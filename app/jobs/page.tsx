import { getJobListings } from "@/lib/db";
import JobsBoard from "./jobs-board";
export const revalidate=60;
export default async function JobsPage() {
 const jobs=await getJobListings();
 return <main className="directoryPage jobsMarketplace"><nav className="nav wrap"><a className="brand brandLockup" href="/"><img src="/signal-services-mark.svg" alt=""/><span className="brandWords">SIGNAL <b>SERVICES</b></span></a><div className="navlinks"><a href="/">Home</a><a href="/services">Services Offered</a><a href="/employer">For Employers</a><a className="navcta" href="/jobs/post">Post a job</a></div></nav>
 <section className="directoryHero"><div className="wrap"><div className="eyebrow muted">LOCAL WORK OPPORTUNITIES</div><h1>Find work that<br/><em>moves you forward.</em></h1><p>Browse daily shifts and weekly opportunities in your community.</p></div></section>
 <section className="wrap directoryContent"><JobsBoard jobs={jobs}/></section><footer className="wrap footer"><a className="brand" href="/">SIGNAL<span> SERVICES</span></a><p>Local connections. Work that gets done.</p></footer></main>;
}
