import type { Metadata } from "next";
import { getJobListings } from "@/lib/db";
import JobsBoard from "./jobs-board";
export const metadata: Metadata = {
  title: "Winnipeg Jobs & Daily Shift Work | Find Local Employment",
  description: "Browse daily jobs, weekly shifts and local employment opportunities in Winnipeg, Manitoba. Explore construction, skilled trades, warehousing, manufacturing, hospitality, retail and more.",
  keywords: ["Winnipeg jobs", "jobs in Winnipeg", "Winnipeg daily jobs", "Winnipeg shift work", "part-time jobs Winnipeg", "weekly jobs Winnipeg", "Winnipeg staffing", "Manitoba employment"],
  alternates: { canonical: "/jobs" },
  openGraph: { type: "website", locale: "en_CA", title: "Winnipeg Jobs & Daily Shift Work | STONE & SIGNAL", description: "Browse daily shifts and professional employment opportunities across Winnipeg, Manitoba." },
  twitter: { card: "summary", title: "Winnipeg Jobs & Daily Shift Work | STONE & SIGNAL", description: "Browse daily shifts and professional employment opportunities across Winnipeg, Manitoba." },
};
export const revalidate=60;
const industries=["Construction & Trades","Warehousing & Logistics","Manufacturing","Hospitality & Food Service","Retail","Healthcare Support","Transportation","Cleaning & Facilities","Administration","Landscaping & Seasonal","Security","Events"];
const workplacePhotos=[
 {title:"Skilled trades & construction",image:"https://premiercs.com/_next/image?q=75&url=https%3A%2F%2Fpremier-cms-production.vercel.app%2Fapi%2Fmedia%2Ffile%2F2151933426.jpg&w=3840",alt:"Professional construction tradespeople working on a building site"},
 {title:"Warehouse & logistics",image:"https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=82",alt:"Organized warehouse and logistics operation"},
 {title:"Leadership & professional teams",image:"https://www.jucemagazine.com/wp-content/uploads/2023/11/DSC09837-1365x2048.jpg",alt:"Confident business professional in a tailored dark suit"},
];
export default async function JobsPage() {
 const jobs=await getJobListings();
 return <main className="directoryPage jobsMarketplace staffingProfessionalExperience"><nav className="nav wrap"><a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><div className="navlinks"><a href="/">Choose division</a><a href="/employer">For Employers</a><a className="navcta" href="/jobs/post">Post a shift</a></div></nav>
 <section className="directoryHero photoDirectoryHero staffingProfessionalHero"><img className="directoryHeroPhoto" src="https://premiercs.com/_next/image?q=75&url=https%3A%2F%2Fpremier-cms-production.vercel.app%2Fapi%2Fmedia%2Ffile%2F2151933426.jpg&w=3840" alt="Professional tradespeople in hard hats working together on a construction project" fetchPriority="high"/><div className="wrap"><div className="eyebrow">EMPLOYERS &amp; STAFFING · WINNIPEG, MANITOBA</div><h1>Good people.<br/><em>Real opportunities.</em></h1><p>Connect with Winnipeg employers and workers across construction, skilled trades, logistics, manufacturing, hospitality, retail, healthcare support and professional workplaces.</p><div className="staffingHeroActions"><a href="#open-roles">Find opportunities ↘</a><a href="/jobs/post">Post a shift ↗</a></div></div></section>
 <section className="staffingWorkplaceShowcase"><div className="wrap"><div className="staffingShowcaseIntro"><div><span className="eyebrow">WORK HAPPENS EVERYWHERE</span><h2>Built around <em>real work.</em></h2></div><p>From the job site to the warehouse, from customer service to the office—find opportunities across the workplaces that keep Winnipeg moving.</p></div><div className="staffingWorkplaceGrid">{workplacePhotos.map((item,index)=><article key={item.title}><img src={item.image} alt={item.alt} loading="lazy"/><div><span>0{index+1} / WORKPLACE</span><h3>{item.title}</h3></div></article>)}</div></div></section>
 <section className="industryBand"><div className="wrap"><div className="industryLabel">EXPLORE JOB CATEGORIES IN WINNIPEG</div><div className="industryChips">{industries.map(x=><span key={x}>{x}</span>)}</div></div></section>
 <section className="wrap directoryContent" id="open-roles"><JobsBoard jobs={jobs}/></section><section className="crossLinkBanner staffingCrossLink"><div><span className="eyebrow">NEED A DIFFERENT KIND OF HELP?</span><h2>Looking for local services instead?</h2><p>Explore local providers for home projects, repairs, cleaning and more in Winnipeg.</p></div><a href="/services">Explore Services &amp; Customers <span aria-hidden="true">↗</span></a></section><nav className="divisionCrossLinks"><span>Explore all STONE &amp; SIGNAL divisions</span><a href="/jobs">Staffing</a><a href="/services">Services</a><a href="/media">Media &amp; Advertising</a><a href="/mobility">Mobility &amp; Delivery</a><a href="/freelance">Freelance &amp; Skills</a></nav>
    <footer className="wrap footer"><a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><p>Employers &amp; Staffing · Winnipeg</p></footer></main>;
}
