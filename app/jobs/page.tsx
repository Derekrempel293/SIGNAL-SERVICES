import type { Metadata } from "next";
import { getJobListings } from "@/lib/db";
import JobsBoard from "./jobs-board";
export const metadata: Metadata = {
  title: "Winnipeg Jobs & Daily Shift Work | Find Local Employment",
  description: "Browse daily jobs, weekly shifts and local employment opportunities in Winnipeg, Manitoba. Explore construction, warehouse, hospitality, retail, trades and more.",
  keywords: ["Winnipeg jobs", "jobs in Winnipeg", "Winnipeg daily jobs", "Winnipeg shift work", "part-time jobs Winnipeg", "weekly jobs Winnipeg", "Winnipeg staffing", "Manitoba employment"],
  alternates: { canonical: "/jobs" },
  openGraph: { type: "website", locale: "en_CA", title: "Winnipeg Jobs & Daily Shift Work | STONE & SIGNAL", description: "Browse daily jobs, weekly shifts and local employment opportunities across Winnipeg, Manitoba." },
  twitter: { card: "summary", title: "Winnipeg Jobs & Daily Shift Work | STONE & SIGNAL", description: "Browse daily jobs, weekly shifts and local employment opportunities across Winnipeg, Manitoba." },
};
export const revalidate=60;
const industries=["Construction & Trades","Warehousing & Logistics","Manufacturing","Hospitality & Food Service","Retail","Healthcare Support","Transportation","Cleaning & Facilities","Administration","Landscaping & Seasonal","Security","Events"];
export default async function JobsPage() {
 const jobs=await getJobListings();
 return <main className="directoryPage jobsMarketplace"><nav className="nav wrap"><a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><div className="navlinks"><a href="/">Choose division</a><a href="/employer">For Employers</a><a className="navcta" href="/jobs/post">Post a shift</a></div></nav>
 <section className="directoryHero photoDirectoryHero"><img className="directoryHeroPhoto" src="https://images.unsplash.com/photo-1744835736052-54721016e4e3?auto=format&fit=crop&w=1600&q=82" alt="Construction workers at a building site" fetchPriority="high"/><div className="wrap"><div className="eyebrow">EMPLOYERS &amp; STAFFING · WINNIPEG, MANITOBA</div><h1>Find the people.<br/><em>Find the work.</em></h1><p>Browse Winnipeg jobs, daily shifts and weekly employment opportunities across construction, trades, warehousing, manufacturing, hospitality, retail and more.</p></div></section>
 <section className="industryBand"><div className="wrap"><div className="industryLabel">EXPLORE JOB CATEGORIES IN WINNIPEG</div><div className="industryChips">{industries.map(x=><span key={x}>{x}</span>)}</div></div></section>
 <section className="wrap directoryContent"><JobsBoard jobs={jobs}/></section><section className="crossLinkBanner staffingCrossLink"><div><span className="eyebrow">NEED A DIFFERENT KIND OF HELP?</span><h2>Looking for local services instead?</h2><p>Explore local providers for home projects, repairs, cleaning and more in Winnipeg.</p></div><a href="/services">Explore Services &amp; Customers <span aria-hidden="true">↗</span></a></section><nav className="divisionCrossLinks"><span>Explore all STONE &amp; SIGNAL divisions</span><a href="/jobs">Staffing</a><a href="/services">Services</a><a href="/media">Media &amp; Advertising</a><a href="/mobility">Mobility &amp; Delivery</a><a href="/freelance">Freelance &amp; Skills</a></nav>
    <footer className="wrap footer"><a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><p>Employers &amp; Staffing · Winnipeg</p></footer></main>;
}
