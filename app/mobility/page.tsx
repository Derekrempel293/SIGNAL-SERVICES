import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Winnipeg Rides, Local Delivery & Moving Services",
  description: "Explore the STONE & SIGNAL mobility concept for passenger transportation, local package delivery, furniture transport, cargo vans and moving services in Winnipeg.",
  keywords: ["Winnipeg transportation", "Winnipeg local delivery", "package delivery Winnipeg", "furniture delivery Winnipeg", "moving truck Winnipeg", "cargo van Winnipeg", "rides Winnipeg"],
  alternates: { canonical: "/mobility" },
  openGraph: { type: "website", locale: "en_CA", title: "Winnipeg Mobility & Delivery Enquiries | STONE & SIGNAL", description: "Explore local delivery and moving enquiries in Winnipeg. Passenger transport remains early access and is not yet bookable." },
  twitter: { card: "summary", title: "Winnipeg Mobility & Delivery Enquiries | STONE & SIGNAL", description: "Explore local delivery and moving enquiries in Winnipeg. Passenger transport remains early access and is not yet bookable." },
};

const services = [
  { id:"rides", number:"01", title:"Passenger rides", detail:"Airport transfers, appointments, business travel and local trip enquiries. Passenger trips are not bookable until all operating requirements are confirmed.", category:"Passenger ride enquiry", image:"https://images.pexels.com/photos/36377051/pexels-photo-36377051.jpeg?auto=compress&cs=tinysrgb&w=1000", alt:"Professional chauffeur in a dark suit standing beside a black executive SUV" },
  { id:"delivery", number:"02", title:"Packages & delivery", detail:"Local parcel runs, store pickups and business deliveries. Tell us what needs to move and where it needs to go.", category:"Moving & delivery", image:"https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1000&q=82", alt:"Delivery truck on the road" },
  { id:"moving", number:"03", title:"Furniture & moving", detail:"Furniture pickups, larger purchases, cargo van requests and local moving enquiries.", category:"Moving & delivery", image:"https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=1000&q=82", alt:"Moving boxes prepared for transport" },
];

export default function MobilityPage() {
  return <main className="newDivisionPage mobilityTheme mobilityExperience">
    <header className="newDivisionNav mobilityNav">
      <Link href="/" className="newDivisionBrand"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/>STONE <b>&amp; SIGNAL</b></Link>
      <nav aria-label="Mobility navigation" className="mobilityQuickNav"><a href="#services">Services</a><a href="#service-map">Service map</a><Link href="/join">Drive with us</Link></nav>
      <Link href="/" className="mobilityNetworkLink">All divisions ↗</Link>
    </header>

    <section className="mobilityHero">
      <div className="mobilityHeroCopy">
        <div className="newDivisionEyebrow">DIVISION 04 · WINNIPEG MOBILITY &amp; DELIVERY</div>
        <p className="mobilityKicker">YOUR CITY. CONNECTED.</p>
        <h1>Ready when<br/><em>you need to move.</em></h1>
        <p className="mobilityHeroLead">One simple place to enquire about local rides, business transport, package delivery and moving help across Winnipeg.</p>
        <div className="mobilityHeroActions"><a className="mobilityPrimaryAction" href="#services">Explore services <span>↓</span></a><a className="mobilitySecondaryAction" href="#service-map">View Winnipeg map ↗</a></div>
        <div className="mobilityHeroTrust"><span>01 / Choose a service</span><span>02 / Tell us the route</span><span>03 / Provider follow-up</span></div>
      </div>
      <figure className="mobilityHeroVisual">
        <img src="https://images.pexels.com/photos/36377051/pexels-photo-36377051.jpeg?auto=compress&cs=tinysrgb&w=2000" alt="Professional chauffeur in a dark suit standing confidently beside a black executive SUV" fetchPriority="high"/>
        <figcaption><b>Professional service.</b><span>Illustrative chauffeur photography · Fleet availability not yet confirmed</span></figcaption>
      </figure>
      <div className="mobilityHeroFoot"><span>STONE &amp; SIGNAL / MOBILITY</span><span>LOCAL MOVEMENT, MADE SIMPLE</span></div>
    </section>

    <section className="mobilityServiceSection" id="services">
      <div className="mobilitySectionIntro"><div><span className="mobilitySectionLabel">PICK WHAT YOU NEED</span><h2>Three ways to <em>get moving.</em></h2></div><p>Start with the service. We’ll collect the details needed for a provider to follow up. No complicated booking flow.</p></div>
      <div className="mobilityServiceGrid">{services.map(service=><article className="mobilityServiceCard" id={service.id} key={service.id}>
        <div className="mobilityServiceImage"><img src={service.image} alt={service.alt} loading="lazy"/><span>{service.number} / 03</span></div>
        <div className="mobilityServiceBody"><h3>{service.title}</h3><p>{service.detail}</p><Link href={`/request?category=${encodeURIComponent(service.category)}&title=${encodeURIComponent(service.title)}&area=Winnipeg`}>Start an enquiry <span>↗</span></Link></div>
      </article>)}</div>
    </section>

    <section className="mobilityMapSection" id="service-map">
      <div className="mobilityMapCopy"><span className="mobilitySectionLabel">LOCAL COVERAGE</span><h2>See the city.<br/><em>Plan your route.</em></h2><p>Explore Winnipeg on the map, then include your pickup area and destination in your enquiry. The map is for location context—not live vehicle tracking.</p><div className="mobilityMapLegend"><span><i className="mapDot mapDotGreen"></i> Winnipeg service area concept</span><span><i className="mapDot mapDotCream"></i> Pickup &amp; destination details</span></div><Link href="/request?category=Moving%20%26%20delivery&title=Route%20or%20delivery%20enquiry&area=Winnipeg" className="mobilityMapCta">Add a route to your enquiry ↗</Link></div>
      <div className="mobilityMapFrame"><iframe title="Map of Winnipeg, Manitoba" src="https://www.openstreetmap.org/export/embed.html?bbox=-97.25%2C49.78%2C-96.95%2C49.94&layer=mapnik" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe><div className="mobilityMapCaption"><span>WINNIPEG, MANITOBA</span><a href="https://www.openstreetmap.org/#map=12/49.895/-97.138" target="_blank" rel="noreferrer">Open full map ↗</a></div></div>
    </section>

    <section className="mobilityFleetStrip"><div><span className="mobilitySectionLabel">A CONNECTED LOCAL FLEET</span><h2>From one parcel<br/>to a passenger trip.</h2></div><div className="mobilityFleetImages"><figure><img src="https://images.unsplash.com/photo-1681415614373-0b25dbdef2f4?auto=format&fit=crop&w=900&q=82" alt="Urban delivery cyclist with parcel box" loading="lazy"/><figcaption>Last-mile delivery</figcaption></figure><figure><img src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=900&q=82" alt="Commercial delivery truck" loading="lazy"/><figcaption>Business transport</figcaption></figure></div></section>

    <section className="mobilityNotice"><b>EARLY ACCESS — ENQUIRIES ONLY</b><p>Live ride booking, driver dispatch, real-time tracking and confirmed fleet availability are not active yet. Passenger and delivery operations will only launch after applicable licensing, insurance, vehicle and driver requirements are verified.</p></section>
    <nav className="divisionCrossLinks"><span>Explore the STONE &amp; SIGNAL network</span><Link href="/jobs">Staffing</Link><Link href="/services">Services</Link><Link href="/media">Media</Link><Link href="/freelance">Freelance</Link></nav>
    <footer className="divisionFooter wrap"><a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><span>Local connections. Work that gets done.</span><span>© {new Date().getFullYear()}</span></footer>
  </main>;
}
