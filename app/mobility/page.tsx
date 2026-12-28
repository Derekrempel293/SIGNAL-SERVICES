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
 { code:"01 / RIDE", title:"Passenger trip interest", detail:"Tell us what kind of local trip you need. Passenger rides are not bookable until licensing, insurance and driver requirements are confirmed.", category:"Passenger ride enquiry" },
 { code:"02 / DELIVER", title:"Packages & local delivery", detail:"Ask about moving parcels, purchases and other items around Winnipeg.", category:"Moving & delivery" },
 { code:"03 / MOVE", title:"Furniture & larger moves", detail:"Describe your load, pickup area and destination to request a local moving quote.", category:"Moving & delivery" },
];
export default function MobilityPage(){return <main className="newDivisionPage mobilityTheme">
<header className="newDivisionNav"><Link href="/" className="newDivisionBrand"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/>STONE <b>&amp; SIGNAL</b></Link><Link href="/">All divisions ↗</Link></header>
<section className="newDivisionHero"><div className="newDivisionEyebrow">DIVISION 04 · MOBILITY & DELIVERY · WINNIPEG</div><h1>Move people.<br/><em>Move what matters.</em></h1><p>A connected marketplace for Winnipeg rides, local deliveries and moving services—from a small package to a full truck.</p><div className="newDivisionTags"><span>Passenger rides</span><span>Packages & parcels</span><span>Furniture delivery</span><span>Cargo vans</span><span>Moving trucks</span><span>Scheduled requests</span></div><div className="newDivisionActions"><Link href="/request?category=Moving%20%26%20delivery&title=Local%20delivery%20or%20moving%20request&area=Winnipeg">Request delivery or moving help ↗</Link><Link href="/join">Register interest as a provider ↗</Link></div><div className="newDivisionStatus">EARLY ACCESS · ENQUIRIES ONLY · NO LIVE RIDE BOOKING OR DRIVER DISPATCH YET</div></section>
<section className="newDivisionSections"><h2>One place for <em>local transportation.</em></h2><div className="newDivisionTiles">{services.map(item=><article key={item.code}><b>{item.code}</b><h3>{item.title}</h3><p>{item.detail}</p><Link href={`/request?category=${encodeURIComponent(item.category)}&title=${encodeURIComponent(item.title)}&area=Winnipeg`}>Start an enquiry ↗</Link></article>)}</div><p className="newDivisionLegal">Transportation services will require appropriate licensing, commercial insurance, driver and vehicle checks, and compliance with applicable Manitoba and Winnipeg rules before launch. Submitting an enquiry is not a confirmed ride or delivery booking.</p></section>
<nav className="divisionCrossLinks"><span>Explore the STONE &amp; SIGNAL network</span><Link href="/jobs">Staffing</Link><Link href="/services">Services</Link><Link href="/media">Media</Link><Link href="/freelance">Freelance</Link></nav></main>}
