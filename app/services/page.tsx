import type { Metadata } from "next";
import { getServiceListings } from "@/lib/db";
import ServiceFilters from "./service-filters";
export const metadata: Metadata = {
  title: "Local Services in Winnipeg | Find Trusted Service Providers",
  description: "Find local service providers in Winnipeg for home repairs, cleaning, yard care, moving, plumbing, electrical work and business services. Explore providers and request help.",
  keywords: ["Winnipeg services", "local services Winnipeg", "Winnipeg service providers", "handyman Winnipeg", "cleaning services Winnipeg", "yard care Winnipeg", "moving services Winnipeg", "plumber Winnipeg", "electrician Winnipeg"],
};
export const revalidate = 60;
export default async function ServicesPage() {
  const listings = await getServiceListings();
  return <main className="directoryPage servicesMarketplace">
    <nav className="nav wrap"><a className="brand brandLockup" href="/"><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><div className="navlinks"><a href="/">Choose division</a><a href="/request">Request a service</a><a href="/account">Account</a><a className="navcta" href="/join">List your services</a></div></nav>
    <section className="directoryHero"><div className="directoryHeroPhoto" aria-hidden="true"><img src="https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1400&q=85" alt="" fetchPriority="high"/></div><div className="wrap"><div className="eyebrow">SERVICES &amp; CUSTOMERS · WINNIPEG, MANITOBA</div><h1>Find the right help<br/><em>for your next project.</em></h1><p>Explore local Winnipeg service providers for home repairs, cleaning, yard care, moving, plumbing, electrical work and business projects. Compare offerings and connect about the work you need done.</p></div></section>
    <section className="wrap directoryContent"><ServiceFilters listings={listings} /></section><section className="wrap crossLinkBanner servicesCrossLink"><div><span className="eyebrow">LOOKING FOR WORK OR STAFF?</span><h2>Explore jobs and staffing opportunities.</h2><p>Browse daily shifts and weekly employment opportunities in Winnipeg, or connect with local employers.</p></div><a href="/jobs">Explore Employers &amp; Staffing <span aria-hidden="true">↗</span></a></section>
    <footer className="wrap footer"><a className="brand" href="/">STONE <span>&amp; SIGNAL</span></a><p>Services &amp; Customers · Winnipeg</p><small>© {new Date().getFullYear()} Signal Services</small></footer>
  </main>;
}
