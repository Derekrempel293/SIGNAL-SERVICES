import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { neon } from "@neondatabase/serverless";
import { auth } from "@/lib/auth/server";
import SignOutButton from "@/app/account/sign-out-button";
import ProviderListingControl from "./provider-listing-control";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export const dynamic = "force-dynamic";

export default async function ProviderPage() {
  const { data } = await auth.getSession();
  if (!data?.user) redirect("/auth/sign-in");
  let listings: Array<Record<string, unknown>> = [];
  let profile: Record<string, unknown> | null = null;
  let failed = false;
  try {
    const sql = neon(process.env.DATABASE_URL!);
    const rows = await sql`
      SELECT p.id::text AS profile_id, p.business_name, p.bio, p.service_area AS profile_area,
        p.is_verified, p.is_active AS profile_active, l.id::text AS listing_id, l.title,
        l.description, l.service_area, l.is_active, l.starting_price_cents, l.price_unit,
        c.name AS category_name
      FROM neon_auth."user" au
      JOIN public.users u ON lower(u.email) = lower(au.email)
      JOIN public.provider_profiles p ON p.user_id = u.id
      LEFT JOIN public.service_listings l ON l.provider_id = p.id
      LEFT JOIN public.service_categories c ON c.id = l.category_id
      WHERE lower(au.email) = lower(${data.user.email}) AND au."emailVerified" = true
      ORDER BY l.created_at DESC
    `;
    if (rows.length) {
      profile = rows[0];
      listings = rows.filter(row => row.listing_id);
    }
  } catch (error) {
    console.error("Provider workspace could not load:", error);
    failed = true;
  }

  return <main>
    <nav className="nav wrap"><Link className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></Link><div className="navlinks"><Link href="/services">Browse services</Link><SignOutButton /></div></nav>
    <section className="directoryHero"><div className="wrap"><div className="eyebrow muted">PROVIDER WORKSPACE</div><h1>Your services.<br/><em>Your business.</em></h1><p>Manage the public visibility of your approved STONE &amp; SIGNAL service listings.</p></div></section>
    <section className="wrap adminContent">
      {failed ? <div className="emptyState"><h3>Workspace unavailable.</h3><p>Please try again later.</p></div> : !profile ? <div className="emptyState"><h3>Your provider profile is not published yet, or your email is not verified.</h3><p>Verify your account email, submit an application, receive approval and opt in to public directory display. Use the same email address for your account and application.</p><Link className="button primary" href="/join">Apply to join the directory ↗</Link></div> : <>
        <div className="adminSectionHead"><h2>{String(profile.business_name || data.user.name || "Your provider profile")}</h2><span>{profile.is_verified ? "Verified provider" : "Not verified"}</span></div>
        <p className="requestNotice">{String(profile.bio || "")}</p>
        <p className="requestNotice">Service area: {String(profile.profile_area || "Not set")}. Verification is separate from application approval.</p>
        <div className="adminSectionHead"><h2>Your service listings</h2><span>{listings.length} total</span></div>
        {listings.length ? <div className="providerListingGrid">{listings.map(row => <article className="dashboardTile" key={String(row.listing_id)}>
          <div className="eyebrow muted">{String(row.category_name || "SERVICE")}</div>
          <h3>{String(row.title)}</h3><p>{String(row.description)}</p>
          <small>{String(row.service_area)} · {row.price_unit === "quote" ? "Quote on request" : "Price shown on listing"}</small>
          <ProviderListingControl id={String(row.listing_id)} initialTitle={String(row.title)} initialDescription={String(row.description)} initialArea={String(row.service_area)} initialActive={row.is_active === true} />
        </article>)}</div> : <p className="requestNotice">No service listings are attached to this profile yet. Contact STONE &amp; SIGNAL to add another category.</p>}
      </>}
    </section>
    <footer className="wrap footer"><a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><p>Local connections. Work that gets done.</p></footer>
  </main>;
}
