import { getServiceListings } from "@/lib/db";
import ServiceFilters from "./service-filters";
export const revalidate = 60;
export default async function ServicesPage() {
  const listings = await getServiceListings();
  return <main className="directoryPage servicesMarketplace">
    <nav className="nav wrap"><a className="brand brandLockup" href="/"><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><div className="navlinks"><a href="/">Choose division</a><a href="/request">Request a service</a><a href="/account">Account</a><a className="navcta" href="/join">List your services</a></div></nav>
    <section className="directoryHero"><div className="wrap"><div className="eyebrow">SERVICES &amp; CUSTOMERS</div><h1>Find the right help<br/><em>for your next project.</em></h1><p>Explore local service providers, compare offerings and connect directly about the work you need done.</p></div></section>
    <section className="wrap directoryContent"><ServiceFilters listings={listings} /></section>
    <footer className="wrap footer"><a className="brand" href="/">STONE <span>&amp; SIGNAL</span></a><p>Services &amp; Customers</p><small>© {new Date().getFullYear()} Signal Services</small></footer>
  </main>;
}
