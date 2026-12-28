import { getJobListings } from "@/lib/db";
import JobsBoard from "./jobs-board";
export const revalidate=60;
const industries=["Construction & Trades","Warehousing & Logistics","Manufacturing","Hospitality & Food Service","Retail","Healthcare Support","Transportation","Cleaning & Facilities","Administration","Landscaping & Seasonal","Security","Events"];
export default async function JobsPage() {
 const jobs=await getJobListings();
 return <main className="directoryPage jobsMarketplace"><nav className="nav wrap"><a className="brand brandLockup" href="/"><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><div className="navlinks"><a href="/">Choose division</a><a href="/employer">For Employers</a><a className="navcta" href="/jobs/post">Post a shift</a></div></nav>
 <section className="directoryHero"><div className="wrap"><div className="eyebrow">EMPLOYERS &amp; STAFFING</div><h1>Find the people.<br/><em>Find the work.</em></h1><p>A dedicated staffing marketplace for daily shifts and weekly opportunities across Winnipeg industries.</p></div></section>
 <section className="industryBand"><div className="wrap"><div className="industryLabel">EXPLORE INDUSTRIES</div><div className="industryChips">{industries.map(x=><span key={x}>{x}</span>)}</div></div></section>
 <section className="wrap directoryContent"><JobsBoard jobs={jobs}/></section><section className="crossLinkBanner staffingCrossLink"><div><span className="eyebrow">NEED A DIFFERENT KIND OF HELP?</span><h2>Looking for local services instead?</h2><p>Explore trusted local providers for projects, repairs, cleaning and more.</p></div><a href="/services">Explore Services &amp; Customers <span aria-hidden="true">↗</span></a></section><footer className="wrap footer"><a className="brand" href="/">STONE <span>&amp; SIGNAL</span></a><p>Employers &amp; Staffing</p></footer></main>;
}
