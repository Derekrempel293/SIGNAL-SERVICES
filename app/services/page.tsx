import type { Metadata } from "next";
import { getServiceListings } from "@/lib/db";
import ServiceFilters from "./service-filters";
export const metadata: Metadata = {
  title: "Winnipeg Home Repairs & Professional Trades | STONE & SIGNAL",
  description: "Find Winnipeg professional tradespeople and home service providers for plumbing, electrical repairs, carpentry, painting, drywall, HVAC, renovations, cleaning and yard care.",
  keywords: ["Winnipeg home repairs", "Winnipeg handyman", "Winnipeg plumber", "Winnipeg electrician", "Winnipeg carpenter", "Winnipeg painting", "Winnipeg drywall repair", "Winnipeg HVAC", "Winnipeg home renovation", "local trades Winnipeg"],
  alternates: { canonical: "/services" },
  openGraph: { type: "website", locale: "en_CA", title: "Professional Home Repairs & Trades in Winnipeg | STONE & SIGNAL", description: "Connect with local tradespeople for plumbing, electrical, carpentry, painting, repairs and home projects." },
  twitter: { card: "summary", title: "Professional Home Repairs & Trades in Winnipeg | STONE & SIGNAL", description: "Connect with local tradespeople for plumbing, electrical, carpentry, painting, repairs and home projects." },
};
export const revalidate = 60;
const tradePhotos = [
  {title:"Plumbing & fixtures",description:"Faucets, leaks, drains and bathroom repairs.",image:"https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=1100&q=88",alt:"Professional plumber working on household pipework"},
  {title:"Electrical work",description:"Lighting, switches and electrical improvements.",image:"https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1100&q=88",alt:"Professional electrician completing an installation"},
  {title:"Carpentry & repairs",description:"Doors, trim, drywall, fixtures and finishing.",image:"https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1100&q=88",alt:"Carpenter working with professional tools"},
  {title:"Painting & renovation",description:"Interior painting, patching and renovation work.",image:"https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=1100&q=88",alt:"Professional painter working on a home interior"},
];
export default async function ServicesPage() {
  const listings = await getServiceListings();
  return <main className="directoryPage servicesMarketplace servicesTradesExperience">
    <nav className="nav wrap"><a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><div className="navlinks"><a href="/">Choose division</a><a href="/request">Request a service</a><a href="/account">Account</a><a className="navcta" href="/join">List your services</a></div></nav>
    <section className="directoryHero photoDirectoryHero servicesTradesHero"><img className="directoryHeroPhoto" src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2000&q=88" alt="Professional electrician in workwear carrying out a household electrical installation" fetchPriority="high"/><div className="wrap"><div className="eyebrow">SERVICES &amp; CUSTOMERS · WINNIPEG, MANITOBA</div><h1>Skilled hands.<br/><em>Work done right.</em></h1><p>Connect with local professional tradespeople for household repairs, plumbing, electrical work, carpentry, painting, renovations, cleaning and more. Find the right help for the job in your home or business.</p><a className="servicesHeroCta" href="/request">Tell us what needs fixing <span>↗</span></a></div></section>
    <section className="servicesTradeShowcase wrap"><div className="servicesTradeIntro"><span className="eyebrow">REAL-WORLD SKILLS. LOCAL SERVICE.</span><h2>Professional help<br/>around the <em>house.</em></h2><p>From a leaking tap to a room refresh, explore the kinds of skilled work customers can request through the marketplace.</p></div><div className="servicesTradeGrid">{tradePhotos.map((item,index)=><article className="servicesTradeCard" key={item.title}><div className="servicesTradePhoto"><img src={item.image} alt={item.alt} loading="lazy"/><span>0{index+1}</span></div><div><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div></section>
    <section className="wrap directoryContent"><ServiceFilters listings={listings} /></section><section className="wrap crossLinkBanner servicesCrossLink"><div><span className="eyebrow">LOOKING FOR WORK OR STAFF?</span><h2>Explore jobs and staffing opportunities.</h2><p>Browse daily shifts and weekly employment opportunities in Winnipeg, or connect with local employers.</p></div><a href="/jobs">Explore Employers &amp; Staffing <span aria-hidden="true">↗</span></a></section>
    <nav className="divisionCrossLinks"><span>Explore all STONE &amp; SIGNAL divisions</span><a href="/jobs">Staffing</a><a href="/services">Services</a><a href="/media">Media &amp; Advertising</a><a href="/mobility">Mobility &amp; Delivery</a><a href="/freelance">Freelance &amp; Skills</a></nav>
    <footer className="wrap footer"><a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><p>Services &amp; Customers · Winnipeg</p><small>© {new Date().getFullYear()} STONE &amp; SIGNAL</small></footer>
  </main>;
}
