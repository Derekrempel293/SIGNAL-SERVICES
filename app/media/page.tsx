import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = {
  title: "Winnipeg Marketing, Branding & Web Design Services",
  description: "Explore branding, graphic design, website development, social media marketing, advertising campaigns and lead-generation services for Winnipeg businesses.",
  keywords: ["Winnipeg marketing agency", "Winnipeg web design", "branding Winnipeg", "graphic design Winnipeg", "social media marketing Winnipeg", "advertising Winnipeg", "lead generation Winnipeg"],
  alternates: { canonical: "/media" },
  openGraph: { type: "website", locale: "en_CA", title: "Winnipeg Marketing, Branding & Web Design | STONE & SIGNAL", description: "Branding, websites, advertising, social media and creative services for Winnipeg businesses." },
  twitter: { card: "summary", title: "Winnipeg Marketing, Branding & Web Design | STONE & SIGNAL", description: "Branding, websites, advertising, social media and creative services for Winnipeg businesses." },
};
const offerings = [
  { code:"01 / BRAND", title:"Identity & design", detail:"Logos, visual systems, brand guidelines and marketing materials for Winnipeg organizations.", category:"Creative & design" },
  { code:"02 / DIGITAL", title:"Websites & presence", detail:"Business websites, landing pages and digital experiences designed around your goals.", category:"Technology & digital" },
  { code:"03 / GROWTH", title:"Advertising & content", detail:"Campaign creative, social content and lead-generation strategy to help local businesses reach customers.", category:"Marketing & social media" },
  { code:"04 / PHOTO", title:"Photography & video", detail:"Product, team and event photography, short-form video and editing.", category:"Photography & video" },
];
export default function MediaPage(){return <main className="newDivisionPage mediaTheme">
<header className="newDivisionNav"><Link href="/" className="newDivisionBrand"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/>STONE <b>&amp; SIGNAL</b></Link><Link href="/">All divisions ↗</Link></header>
<section className="newDivisionHero photoNewDivisionHero"><img className="newDivisionHeroPhoto" src="https://images.unsplash.com/photo-1502982720700-bfff97f2ecac?auto=format&fit=crop&w=1600&q=82" alt="Professional camera and studio equipment" fetchPriority="high"/><div className="newDivisionEyebrow">DIVISION 03 · MEDIA & ADVERTISING · WINNIPEG</div><h1>Make your brand<br/><em>impossible to ignore.</em></h1><p>Creative, digital and marketing services for Winnipeg businesses ready to communicate clearly and grow with confidence—from brand identity and web design to social media and advertising campaigns.</p><div className="newDivisionTags"><span>Brand identity</span><span>Websites</span><span>Graphic design</span><span>Social media</span><span>Campaigns</span><span>Lead generation</span></div><div className="newDivisionActions"><Link href="/request?category=Marketing%20%26%20social%20media&title=Marketing%20or%20advertising%20project&area=Winnipeg">Request a project quote ↗</Link><Link href="/join">Offer creative services ↗</Link></div></section>
<section className="newDivisionSections"><h2>Creative work. <em>Practical outcomes.</em></h2><div className="newDivisionTiles">{offerings.map(item=><article key={item.code}><b>{item.code}</b><h3>{item.title}</h3><p>{item.detail}</p><Link href={`/request?category=${encodeURIComponent(item.category)}&title=${encodeURIComponent(item.title)}&area=Winnipeg`}>Enquire about this service ↗</Link></article>)}</div></section>
<nav className="divisionCrossLinks"><span>Explore the STONE &amp; SIGNAL network</span><Link href="/jobs">Staffing</Link><Link href="/services">Services</Link><Link href="/mobility">Mobility</Link><Link href="/freelance">Freelance</Link></nav><footer className="divisionFooter wrap"><a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><span>Local connections. Work that gets done.</span><span>© {new Date().getFullYear()}</span></footer></main>}
