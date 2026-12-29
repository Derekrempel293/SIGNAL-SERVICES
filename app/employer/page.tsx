import { BrandLogo } from "../components/brand-logo";
import { neon } from "@neondatabase/serverless";
import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/auth/server";
import SignOutButton from "@/app/account/sign-out-button";
import JobStatusControl from "./job-status-control";
import ApplicationStatusControl from "./application-status-control";

export const dynamic = "force-dynamic";

type Job = { id: string; title: string; status: string; created_at: string; location: string; application_count: number };
type Application = { id: string; job_title: string; applicant_name: string; applicant_email: string; applicant_phone: string | null; message: string; status: string; created_at: string };

function SetupNotice() {
  return (
    <main className="employerWorkspace">
      <nav className="nav wrap"><BrandLogo /><div className="navlinks"><Link href="/jobs">Browse jobs</Link></div></nav>
      <section className="directoryHero"><div className="wrap"><div className="eyebrow muted">EMPLOYER WORKSPACE</div><h1>Your hiring<br /><em>dashboard.</em></h1><p>Employer accounts are being connected. Your job listings and applications will be available here once secure sign-in is configured.</p></div></section>
      <section className="wrap adminContent"><div className="emptyState"><h3>Employer sign-in is being configured.</h3><p>You can still prepare a listing. Secure checkout will become available when payment and account services are connected.</p><Link className="button primary" href="/jobs/post">Prepare a job listing ↗</Link></div></section>
    </main>
  );
}

export default async function EmployerPage() {
  const authConfigured = Boolean(process.env.NEON_AUTH_BASE_URL && process.env.NEON_AUTH_COOKIE_SECRET);
  if (!authConfigured) return <SetupNotice />;

  const { data } = await auth.getSession();
  if (!data?.user?.email) redirect("/auth/sign-in");

  const email = data.user.email.toLowerCase();
  let jobs: Job[] = [];
  let applications: Application[] = [];
  let failed = false;

  try {
    const connection = process.env.DATABASE_URL;
    if (!connection) throw new Error("DATABASE_URL is not configured.");
    const sql = neon(connection);
    [jobs, applications] = await Promise.all([
      sql`
        SELECT j.id::text AS id, j.title, j.status, j.created_at::text AS created_at,
          j.location, COUNT(a.id)::int AS application_count
        FROM public.job_listings j
        LEFT JOIN public.job_applications a ON a.job_id = j.id
        WHERE lower(j.employer_email) = ${email} AND j.payment_status = 'paid'
        GROUP BY j.id
        ORDER BY j.created_at DESC
      `,
      sql`
        SELECT a.id::text AS id, j.title AS job_title, a.applicant_name,
          a.applicant_email, a.applicant_phone, a.message, a.status, a.created_at::text AS created_at
        FROM public.job_applications a
        JOIN public.job_listings j ON j.id = a.job_id
        WHERE lower(j.employer_email) = ${email} AND j.payment_status = 'paid'
        ORDER BY a.created_at DESC
        LIMIT 100
      `,
    ]) as [Job[], Application[]];
  } catch (error) {
    console.error("Employer dashboard failed:", error);
    failed = true;
  }

  return (
    <main className="employerWorkspace">
      <nav className="nav wrap"><BrandLogo /><div className="navlinks"><Link href="/jobs">Browse jobs</Link><SignOutButton /></div></nav>
      <section className="directoryHero"><div className="wrap"><div className="eyebrow muted">EMPLOYER WORKSPACE</div><h1>Your hiring<br /><em>dashboard.</em></h1><p>Signed in as {data.user.email}. Paid listings posted with this email appear here.</p></div></section>
      <section className="wrap adminContent">
        <div className="dashboardActions"><Link className="button primary" href="/jobs/post">Post another job ↗</Link><Link className="textlink" href="/account">Account</Link></div>
        {failed ? <div className="emptyState"><h3>Dashboard temporarily unavailable.</h3><p>Check the database connection and marketplace migrations, then try again.</p></div> : <>
          <div className="adminSectionHead"><h2>Your paid job listings</h2><span>{jobs.length} total</span></div>
          {jobs.length ? <div className="adminTableWrap"><table className="adminTable"><thead><tr><th>Job</th><th>Location</th><th>Status</th><th>Applications</th><th>Posted</th></tr></thead><tbody>{jobs.map(job => <tr key={job.id}><td><strong>{job.title}</strong></td><td>{job.location}</td><td><JobStatusControl id={job.id} status={job.status} /></td><td>{job.application_count}</td><td>{new Date(job.created_at).toLocaleDateString("en-CA")}</td></tr>)}</tbody></table></div> : <div className="emptyState"><h3>No paid listings under this email yet.</h3><p>After checkout is confirmed, your listing will appear here. Use the same email address when posting and signing in.</p><Link className="button primary" href="/jobs/post">Post your first job ↗</Link></div>}
          <div className="adminSectionHead"><h2>Applications received</h2><span>{applications.length} recent</span></div>
          {applications.length ? <div className="applicationCards">{applications.map(application => <article className="listingCard" key={application.id}><div className="listingMeta"><span>{application.job_title}</span><ApplicationStatusControl id={application.id} status={application.status} /></div><h3>{application.applicant_name}</h3><p>{application.message}</p><div className="jobDetails"><a href={`mailto:${application.applicant_email}`}>{application.applicant_email}</a>{application.applicant_phone ? <span>{application.applicant_phone}</span> : null}</div><small>{new Date(application.created_at).toLocaleString("en-CA")}</small></article>)}</div> : <p className="requestNotice">Applications will appear here when workers apply.</p>}
        </>}
      </section>
    </main>
  );
}
