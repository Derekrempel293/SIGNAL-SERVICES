import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth/server";
import SignOutButton from "./sign-out-button";

export const dynamic = "force-dynamic";

function AccountSetupNotice() {
  return (
    <main>
      <nav className="nav wrap"><a className="brand" href="/">STONE <span>&amp; SIGNAL</span></a><div className="navlinks"><Link href="/services">Browse services</Link></div></nav>
      <section className="directoryHero"><div className="wrap"><div className="eyebrow muted">YOUR ACCOUNT</div><h1>Your Signal<br /><em>account.</em></h1><p>Secure member sign-in is being connected. Account dashboards will be available as soon as authentication setup is complete.</p></div></section>
      <section className="wrap adminContent"><div className="emptyState"><h3>Account access is temporarily unavailable.</h3><p>You can continue exploring local jobs and services while secure sign-in is configured.</p><div className="dashboardActions"><Link className="button primary" href="/jobs">Browse jobs ↗</Link><Link className="button primary" href="/services">Explore services ↗</Link></div></div></section>
    </main>
  );
}

export default async function AccountPage() {
  const authConfigured = Boolean(process.env.NEON_AUTH_BASE_URL && process.env.NEON_AUTH_COOKIE_SECRET);
  if (!authConfigured) return <AccountSetupNotice />;

  const { data } = await auth.getSession();
  if (!data?.user) redirect("/auth/sign-in");
  const isAdmin = data.user.email.toLowerCase() === process.env.SIGNAL_ADMIN_EMAIL?.toLowerCase();

  return (
    <main>
      <nav className="nav wrap"><a className="brand" href="/">STONE <span>&amp; SIGNAL</span></a><div className="navlinks"><Link href="/services">Browse services</Link><SignOutButton /></div></nav>
      <section className="directoryHero"><div className="wrap"><div className="eyebrow muted">YOUR ACCOUNT</div><h1>Welcome,<br /><em>{data.user.name || "Member"}.</em></h1><p>Signed in as {data.user.email}. Your STONE & SIGNAL account is active.</p></div></section>
      <section className="wrap dashboardGrid">
        <article className="dashboardTile"><div className="eyebrow muted">WORKER WORKSPACE</div><h2>Track your applications</h2><p>See the jobs you have applied for and check application status.</p><Link className="button primary" href="/worker">Open worker dashboard ↗</Link></article>
        <article className="dashboardTile"><div className="eyebrow muted">EMPLOYER WORKSPACE</div><h2>Manage your jobs</h2><p>Review listings and worker applications posted with your sign-in email.</p><Link className="button primary" href="/employer">Open employer dashboard ↗</Link></article>
        <article className="dashboardTile"><div className="eyebrow muted">FIND LOCAL HELP</div><h2>Browse services</h2><p>Search providers by service, provider name or area.</p><Link className="button primary" href="/services">Explore providers ↗</Link></article>
        <article className="dashboardTile"><div className="eyebrow muted">NEED A HAND?</div><h2>Post a request</h2><p>Tell us what needs doing and where.</p><Link className="button primary" href="/request">Post a job ↗</Link></article>
        <article className="dashboardTile"><div className="eyebrow muted">GROW YOUR BUSINESS</div><h2>Join the directory</h2><p>Apply to list your services on STONE & SIGNAL.</p><Link className="button primary" href="/join">Become a provider ↗</Link></article>
        {isAdmin ? <article className="dashboardTile"><div className="eyebrow muted">MANAGE SIGNAL</div><h2>Admin workspace</h2><p>Review recent customer requests and provider applications.</p><Link className="button primary" href="/admin">Open admin ↗</Link></article> : null}
      </section>
    </main>
  );
}
