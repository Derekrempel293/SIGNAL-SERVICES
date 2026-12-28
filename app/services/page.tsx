import { getServiceListings } from "@/lib/db";
import ServiceFilters from "./service-filters";

export const revalidate = 60;

export default async function ServicesPage() {
  const listings = await getServiceListings();
  return (
    <main className="directoryPage">
      <nav className="nav wrap"><a className="brand" href="/">SIGNAL<span> SERVICES</span></a><div className="navlinks"><a href="/">Home</a><a href="/request">Post a job</a><a href="/account">Account</a><a className="navcta" href="/join">List your services</a></div></nav>
      <section className="directoryHero"><div className="wrap"><div className="eyebrow muted">LOCAL SERVICE DIRECTORY</div><h1>Find the right help<br/><em>for the job.</em></h1><p>Explore services offered by local providers. Search by service, provider or area, then send a request with the details of your job.</p></div></section>
      <section className="wrap directoryContent"><ServiceFilters listings={listings} /></section>
      <footer className="wrap footer"><a className="brand" href="/">SIGNAL<span> SERVICES</span></a><p>Local connections. Work that gets done.</p><small>© {new Date().getFullYear()} Signal Services</small></footer>
    </main>
  );
}
