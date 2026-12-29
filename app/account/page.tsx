import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth/server";
import { isVerifiedAdmin } from "@/lib/auth/admin";
import SignOutButton from "./sign-out-button";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const { data } = await auth.getSession();
  if (!data?.user) redirect("/auth/sign-in");
  let isAdmin = false;
  try {
    isAdmin = await isVerifiedAdmin(data.user.email);
  } catch (error) {
    console.error("Admin account check failed:", error);
  }
  return <main>
    <nav className="nav wrap"><a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><div className="navlinks"><Link href="/services">Browse services</Link><SignOutButton /></div></nav>
    <section className="directoryHero"><div className="wrap"><div className="eyebrow muted">YOUR ACCOUNT</div><h1>Welcome,<br/><em>{data.user.name || "Member"}.</em></h1><p>Signed in as {data.user.email}. Your Signal Services account is active.</p></div></section>
    <section className="wrap dashboardGrid">
      <article className="dashboardTile"><div className="eyebrow muted">WORKER WORKSPACE</div><h2>Track your applications</h2><p>See the jobs you have applied for and check application status.</p><Link className="button primary" href="/worker">Open worker dashboard ↗</Link></article>
      <article className="dashboardTile"><div className="eyebrow muted">EMPLOYER WORKSPACE</div><h2>Manage your jobs</h2><p>Review listings and worker applications posted with your sign-in email.</p><Link className="button primary" href="/employer">Open employer dashboard ↗</Link></article>
      <article className="dashboardTile"><div className="eyebrow muted">FIND LOCAL HELP</div><h2>Browse services</h2><p>Search providers by service, provider name or area.</p><Link className="button primary" href="/services">Explore providers ↗</Link></article>
      <article className="dashboardTile"><div className="eyebrow muted">NEED A HAND?</div><h2>Post a request</h2><p>Tell us what needs doing and where.</p><Link className="button primary" href="/request">Post a job ↗</Link></article>
      <article className="dashboardTile"><div className="eyebrow muted">PROVIDER WORKSPACE</div><h2>Manage your services</h2><p>Control the visibility of your approved provider listings.</p><Link className="button primary" href="/provider">Open provider workspace ↗</Link></article>
      <article className="dashboardTile"><div className="eyebrow muted">GROW YOUR BUSINESS</div><h2>Join the directory</h2><p>Apply to list your services on STONE &amp; SIGNAL.</p><Link className="button primary" href="/join">Become a provider ↗</Link></article>
      {isAdmin ? <article className="dashboardTile"><div className="eyebrow muted">MANAGE SIGNAL</div><h2>Admin workspace</h2><p>Review recent customer requests and provider applications.</p><Link className="button primary" href="/admin">Open admin ↗</Link></article> : null}
    </section>
  </main>;
}
