import type { Metadata } from "next";
import { neon } from "@neondatabase/serverless";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth/server";
import { isVerifiedAdmin } from "@/lib/auth/admin";
import SignOutButton from "@/app/account/sign-out-button";
import ProviderApplicationStatusControl from "./provider-application-status-control";
import CustomerRequestStatusControl from "./customer-request-status-control";
import PublishProviderProfileButton from "./publish-provider-profile-button";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const { data } = await auth.getSession();
  if (!data?.user) redirect("/account");
  let authorized = false;
  try {
    authorized = await isVerifiedAdmin(data.user.email);
  } catch (error) {
    console.error("Admin page identity verification failed:", error);
  }
  if (!authorized) redirect("/account");

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) redirect("/account");
  const sql = neon(databaseUrl);
  let requests: Array<Record<string, unknown>> = [];
  let applications: Array<Record<string, unknown>> = [];
  let dataError = false;
  try {
    [requests, applications] = await Promise.all([
      sql`SELECT id::text, customer_name, customer_email, category, service_area, title, status, created_at FROM customer_service_requests ORDER BY created_at DESC LIMIT 100`,
      sql`SELECT a.id::text, a.full_name, a.email, a.business_name, a.category, a.service_area, a.status, a.public_listing_consent, a.created_at, EXISTS (SELECT 1 FROM public.users u JOIN public.provider_profiles p ON p.user_id = u.id WHERE lower(u.email) = lower(a.email)) AS profile_exists FROM provider_applications a ORDER BY a.created_at DESC LIMIT 100`,
    ]) as [Array<Record<string, unknown>>, Array<Record<string, unknown>>];
  } catch (error) {
    console.error("Admin data could not be loaded:", error);
    dataError = true;
  }

  return (
    <main>
      <nav className="nav wrap"><a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><div className="navlinks"><a href="/account">My account</a><SignOutButton /></div></nav>
      <section className="directoryHero"><div className="wrap"><div className="eyebrow muted">RESTRICTED WORKSPACE</div><h1>Signal <em>admin.</em></h1><p>Private operations view. Access requires the configured administrator email and a verified account.</p></div></section>
      <section className="wrap adminContent">
        {dataError ? <div className="emptyState"><h3>Database setup still required.</h3><p>Check the Neon intake migrations before the submissions appear here.</p></div> : <>
          <div className="adminSectionHead"><h2>Customer requests</h2><span>{requests.length} recent</span></div>
          {requests.length ? <div className="adminTableWrap"><table className="adminTable"><thead><tr><th>Job</th><th>Customer</th><th>Category / area</th><th>Status</th><th>Received</th></tr></thead><tbody>{requests.map(row => <tr key={String(row.id)}><td><strong>{String(row.title)}</strong></td><td>{String(row.customer_name)}<small>{String(row.customer_email)}</small></td><td>{String(row.category)}<small>{String(row.service_area)}</small></td><td><CustomerRequestStatusControl id={String(row.id)} status={String(row.status) as "new" | "reviewing" | "matched" | "closed" | "spam"} /></td><td>{new Date(String(row.created_at)).toLocaleDateString("en-CA")}</td></tr>)}</tbody></table></div> : <p className="requestNotice">No customer requests have been received.</p>}
          <div className="adminSectionHead"><h2>Provider applications</h2><span>{applications.length} recent</span></div><p className="requestNotice">Review applications, then publish only when the applicant has separately opted in to public display. Publishing requires an account with the same email, creates an unverified provider profile and adds the approved service to the directory.</p>
          {applications.length ? <div className="adminTableWrap"><table className="adminTable"><thead><tr><th>Applicant</th><th>Business</th><th>Category / area</th><th>Status</th><th>Public profile</th><th>Received</th></tr></thead><tbody>{applications.map(row => <tr key={String(row.id)}><td><strong>{String(row.full_name)}</strong><small>{String(row.email)}</small></td><td>{String(row.business_name ?? "—")}</td><td>{String(row.category)}<small>{String(row.service_area)}</small></td><td><ProviderApplicationStatusControl id={String(row.id)} status={String(row.status) as "new" | "reviewing" | "approved" | "declined"} /></td><td><PublishProviderProfileButton id={String(row.id)} approved={row.status === "approved"} consented={row.public_listing_consent === true} existing={row.profile_exists === true} /></td><td>{new Date(String(row.created_at)).toLocaleDateString("en-CA")}</td></tr>)}</tbody></table></div> : <p className="requestNotice">No provider applications have been received.</p>}
        </>}
      </section>
      <footer className="wrap footer"><a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><p>Private operations workspace.</p><small>© {new Date().getFullYear()} Signal Services</small></footer>
    </main>
  );
}
