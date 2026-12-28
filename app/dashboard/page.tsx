import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import SignOutButton from "./sign-out";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/account");
  const role = (session.user as typeof session.user & { role?: string }).role ?? "customer";

  return (
    <main>
      <nav className="nav wrap"><a className="brand" href="/">SIGNAL<span> SERVICES</span></a><div className="navlinks"><a href="/services">Browse services</a><SignOutButton /></div></nav>
      <section className="directoryHero"><div className="wrap"><div className="eyebrow muted">ACCOUNT DASHBOARD</div><h1>Welcome back,<br/><em>{session.user.name.split(" ")[0]}.</em></h1><p>Your Signal Services account is active. Use the directory to find local help or send us a service request.</p></div></section>
      <section className="wrap dashboardGrid">
        <article className="dashboardTile"><div className="eyebrow muted">YOUR ACCOUNT</div><h2>Account details</h2><p>{session.user.name}<br/>{session.user.email}</p><span className="rolePill">{role === "admin" ? "Administrator" : role === "provider" ? "Service provider" : "Customer"}</span></article>
        <article className="dashboardTile"><div className="eyebrow muted">FIND LOCAL HELP</div><h2>Browse services</h2><p>Search provider listings by service, provider name or area.</p><a className="button primary" href="/services">Explore providers ↗</a></article>
        <article className="dashboardTile"><div className="eyebrow muted">NEED A HAND?</div><h2>Post a request</h2><p>Tell us what needs doing and where. Our team can review your request.</p><a className="button primary" href="/request">Post a job ↗</a></article>
        {role === "admin" ? <article className="dashboardTile"><div className="eyebrow muted">MANAGE SIGNAL</div><h2>Admin workspace</h2><p>Review customer requests and provider applications.</p><a className="button primary" href="/admin">Open admin ↗</a></article> : null}
      </section>
      <footer className="wrap footer"><a className="brand" href="/">SIGNAL<span> SERVICES</span></a><p>Local connections. Work that gets done.</p><small>© {new Date().getFullYear()} Signal Services</small></footer>
    </main>
  );
}
