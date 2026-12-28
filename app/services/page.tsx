import { getServiceListings } from "@/lib/db";

export const revalidate = 60;

function priceLabel(cents: number | null, unit: string) {
  if (cents === null || cents === undefined) return "Request a quote";
  return `$${(cents / 100).toFixed(2)}${unit && unit !== "quote" ? ` / ${unit}` : ""}`;
}

export default async function ServicesPage() {
  const listings = await getServiceListings();
  return (
    <main className="directoryPage">
      <nav className="nav wrap"><a className="brand" href="/">SIGNAL<span> SERVICES</span></a><div className="navlinks"><a href="/">Home</a><a className="navcta" href="mailto:hello@signal-services.ca?subject=List%20my%20services">List your services</a></div></nav>
      <section className="directoryHero"><div className="wrap"><div className="eyebrow muted">LOCAL SERVICE DIRECTORY</div><h1>Find the right help<br/><em>for the job.</em></h1><p>Explore services offered by local providers. Contact providers directly to discuss scope, availability and pricing.</p></div></section>
      <section className="wrap directoryContent">
        <div className="directoryHeading"><div><div className="eyebrow muted">AVAILABLE SERVICES</div><h2>Local providers</h2></div><span className="resultCount">{listings.length} {listings.length === 1 ? "listing" : "listings"}</span></div>
        {listings.length ? <div className="listingGrid">{listings.map((listing) => <article className="listingCard" key={listing.id}><div className="listingMeta"><span>{listing.category_name}</span>{listing.is_verified ? <span className="verified">✓ Verified</span> : null}</div><h3>{listing.title}</h3><p>{listing.description}</p><div className="listingBottom"><div><strong>{listing.provider_name ?? "Local provider"}</strong><small>{listing.service_area}</small></div><strong className="price">{priceLabel(listing.starting_price_cents, listing.price_unit)}</strong></div><a className="listingContact" href={`mailto:hello@signal-services.ca?subject=${encodeURIComponent(`Service enquiry: ${listing.title}`)}&body=${encodeURIComponent(`Hello, I am interested in your ${listing.title} service in ${listing.service_area}. Please contact me with availability and next steps.`)}`}>Enquire about this service <span>↗</span></a></article>)}</div> : <div className="emptyState"><div className="emptyIcon">✳</div><h3>New listings are on the way.</h3><p>We are opening the directory to local service providers. Check back soon or get in touch to be among the first listed.</p><a className="button primary" href="mailto:hello@signal-services.ca?subject=Become%20a%20Signal%20Services%20provider">Become a provider <span>↗</span></a></div>}
      </section>
      <footer className="wrap footer"><a className="brand" href="/">SIGNAL<span> SERVICES</span></a><p>Local connections. Work that gets done.</p><small>© {new Date().getFullYear()} Signal Services</small></footer>
    </main>
  );
}
