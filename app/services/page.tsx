import type { Metadata } from "next";
import { getServiceListings } from "@/lib/db";
import ServiceFilters from "./service-filters";
export const metadata: Metadata = {
  title: "Local Services in Winnipeg | Find Trusted Service Providers",
  description: "Find local service providers in Winnipeg for home repairs, cleaning, yard care, moving, plumbing, electrical work and business services. Explore providers and request help.",
  keywords: ["Winnipeg services", "local services Winnipeg", "Winnipeg service providers", "handyman Winnipeg", "cleaning services Winnipeg", "yard care Winnipeg", "moving services Winnipeg", "plumber Winnipeg", "electrician Winnipeg"],
  alternates: { canonical: "/services" },
  openGraph: { type: "website", locale: "en_CA", title: "Winnipeg Local Services | STONE & SIGNAL", description: "Explore Winnipeg service providers for home repairs, cleaning, moving, plumbing, electrical and more." },
  twitter: { card: "summary", title: "Winnipeg Local Services | STONE & SIGNAL", description: "Explore Winnipeg service providers for home repairs, cleaning, moving, plumbing, electrical and more." },
};
export const revalidate = 60;
export default async function ServicesPage() {
  const listings = await getServiceListings();
  return <main className="directoryPage servicesMarketplace">
    <nav className="nav wrap"><a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><div className="navlinks"><a href="/">Choose division</a><a href="/request">Request a service</a><a href="/account">Account</a><a className="navcta" href="/join">List your services</a></div></nav>
    <section className="directoryHero photoDirectoryHero"><img className="directoryHeroPhoto" src="https://images.unsplash.com/photo-1775178120132-f0ff7fd5cb40?auto=format&fit=crop&w=1600&q=82" alt="Professional cleaner at work" fetchPriority="high"/><div className="wrap"><div className="eyebrow">SERVICES &amp; CUSTOMERS · WINNIPEG, MANITOBA</div><h1>Find the right help<br/><em>for your next project.</em></h1><p>Explore local Winnipeg service providers for home repairs, cleaning, yard care, moving, plumbing, electrical work and business projects. Compare offerings and connect about the work you need done.</p></div></section>
    <section className="wrap directoryContent"><ServiceFilters listings={listings} /></section><section className="wrap crossLinkBanner servicesCrossLink"><div><span className="eyebrow">LOOKING FOR WORK OR STAFF?</span><h2>Explore jobs and staffing opportunities.</h2><p>Browse daily shifts and weekly employment opportunities in Winnipeg, or connect with local employers.</p></div><a href="/jobs">Explore Employers &amp; Staffing <span aria-hidden="true">↗</span></a></section>
    <nav className="divisionCrossLinks"><span>Explore all STONE &amp; SIGNAL divisions</span><a href="/jobs">Staffing</a><a href="/services">Services</a><a href="/media">Media &amp; Advertising</a><a href="/mobility">Mobility &amp; Delivery</a><a href="/freelance">Freelance &amp; Skills</a></nav>
    <footer className="wrap footer"><a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><p>Services &amp; Customers · Winnipeg</p><small>© {new Date().getFullYear()} STONE &amp; SIGNAL</small></footer>
  </main>;
}
