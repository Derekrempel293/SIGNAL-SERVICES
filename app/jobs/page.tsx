import type { Metadata } from "next";
import { getJobListings } from "@/lib/db";
import JobsBoard from "./jobs-board";
import { BrandLogo } from "../components/brand-logo";
import DivisionVisuals from "../components/division-visuals";
export const metadata: Metadata = {
  title: "Winnipeg Jobs & Daily Shift Work | Find Local Employment",
  description: "Browse daily jobs, weekly shifts and local employment opportunities in Winnipeg, Manitoba. Explore construction, warehouse, hospitality, retail, trades and more.",
  keywords: ["Winnipeg jobs", "jobs in Winnipeg", "Winnipeg daily jobs", "Winnipeg shift work", "part-time jobs Winnipeg", "weekly jobs Winnipeg", "Winnipeg staffing", "Manitoba employment"],
};
export const revalidate=60;
const industries=["Construction & Trades","Warehousing & Logistics","Manufacturing","Hospitality & Food Service","Retail","Healthcare Support","Transportation","Cleaning & Facilities","Administration","Landscaping & Seasonal","Security","Events"];
export default async function JobsPage() {
 const jobs=await getJobListings();
 return <main className="directoryPage jobsMarketplace"><nav className="nav wrap"><BrandLogo /><div className="navlinks"><a href="/">Choose division</a><a href="/employer">For Employers</a><a className="navcta" href="/jobs/post">Post a shift</a></div></nav>
 <section className="directoryHero"><div className="directoryHeroPhoto" aria-hidden="true"><img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=85" alt="" fetchPriority="high"/></div><div className="wrap"><div className="eyebrow">EMPLOYERS &amp; STAFFING · WINNIPEG, MANITOBA</div><h1>Find the people.<br/><em>Find the work.</em></h1><p>Browse Winnipeg jobs, daily shifts and weekly employment opportunities across construction, trades, warehousing, manufacturing, hospitality, retail and more.</p></div></section>
 <DivisionVisuals theme="staffing" eyebrow="Winnipeg / workforce in motion" heading="The people powering Winnipeg." description="From trades and construction to logistics, hospitality and local employers, the city runs on people who show up and get the work done." featureImage="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=85" featureAlt="Construction and trades professionals at work" featureLabel="Workforce & daily shifts" landmarks={[{src:"https://upload.wikimedia.org/wikipedia/commons/f/fb/Canadian_Museum_for_Human_Rights_and_downtown_Winnipeg_skyline_at_night%2C_Manitoba%2C_Canada.jpg",alt:"Canadian Museum for Human Rights and Winnipeg skyline",label:"Canadian Museum for Human Rights"},{src:"https://winnipegarchitecture.ca/wp-content/uploads/2025/05/forks42-scaled.jpg",alt:"The Forks riverfront in Winnipeg",label:"The Forks"},{src:"https://www.mhs.mb.ca/docs/sites/images/richardsonbuilding2.jpg",alt:"Richardson Building at Portage and Main in Winnipeg",label:"Portage & Main"}]} />
 <section className="industryBand"><div className="wrap"><div className="industryLabel">EXPLORE JOB CATEGORIES IN WINNIPEG</div><div className="industryChips">{industries.map(x=><span key={x}>{x}</span>)}</div></div></section>
 <section className="wrap directoryContent"><JobsBoard jobs={jobs}/></section><section className="crossLinkBanner staffingCrossLink"><div><span className="eyebrow">NEED A DIFFERENT KIND OF HELP?</span><h2>Looking for local services instead?</h2><p>Explore local providers for home projects, repairs, cleaning and more in Winnipeg.</p></div><a href="/services">Explore Services &amp; Customers <span aria-hidden="true">↗</span></a></section><footer className="wrap footer"><p>Employers &amp; Staffing · Winnipeg</p></footer></main>;
}
