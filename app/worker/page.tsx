import { BrandLogo } from "../components/brand-logo";
import { neon } from "@neondatabase/serverless";
import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/auth/server";
import SignOutButton from "@/app/account/sign-out-button";

export const dynamic = "force-dynamic";

type Row = { id: string; job_title: string; employer_name: string; location: string; application_status: string; job_status: string; created_at: string };

export default async function WorkerPage() {
  const { data } = await auth.getSession();
  if (!data?.user?.email) redirect("/auth/sign-in");

  let rows: Row[] = [];
  let failed = false;
  try {
    const connection = process.env.DATABASE_URL;
    if (!connection) throw new Error("DATABASE_URL is not configured.");
    const sql = neon(connection);
    rows = await sql`
      SELECT a.id::text AS id, j.title AS job_title, j.employer_name, j.location,
        a.status AS application_status, j.status AS job_status, a.created_at::text AS created_at
      FROM public.job_applications a
      JOIN public.job_listings j ON j.id = a.job_id
      WHERE lower(a.applicant_email) = ${data.user.email.toLowerCase()}
        AND j.payment_status = 'paid'
      ORDER BY a.created_at DESC
      LIMIT 100
    ` as Row[];
  } catch (error) {
    console.error("Worker dashboard failed:", error);
    failed = true;
  }

  return (
    <main>
      <nav className="nav wrap"><BrandLogo /><div className="navlinks"><Link href="/jobs">Browse jobs</Link><SignOutButton /></div></nav>
      <section className="directoryHero"><div className="wrap"><div className="eyebrow muted">WORKER WORKSPACE</div><h1>Your work<br /><em>journey.</em></h1><p>Applications submitted with {data.user.email}.</p></div></section>
      <section className="wrap adminContent">
        <div className="dashboardActions"><Link className="button primary" href="/jobs">Find more work ↗</Link><Link className="textlink" href="/account">Account</Link></div>
        {failed ? <div className="emptyState"><h3>Applications temporarily unavailable.</h3><p>Check the database connection and marketplace migrations, then try again.</p></div> : rows.length ? <div className="applicationCards">{rows.map(row => <article className="listingCard" key={row.id}><div className="listingMeta"><span>{row.employer_name}</span><span>{row.application_status}</span></div><h3>{row.job_title}</h3><div className="jobDetails"><span>{row.location}</span><span>Job: {row.job_status}</span><span>Applied {new Date(row.created_at).toLocaleDateString("en-CA")}</span></div></article>)}</div> : <div className="emptyState"><h3>Your next opportunity is out there.</h3><p>Applications you submit using this account email will appear here.</p><Link className="button primary" href="/jobs">Browse local jobs ↗</Link></div>}
      </section>
    </main>
  );
}
