import type { Metadata } from "next";
import { getJobListings } from "@/lib/db";
import JobsBoard from "./jobs-board";
import { BrandLogo } from "../components/brand-logo";

export const metadata: Metadata = {
  title: "Winnipeg Jobs & Daily Shift Work | Find Local Employment",
  description: "Browse daily jobs, weekly shifts and local employment opportunities in Winnipeg, Manitoba. Explore construction, warehouse, hospitality, retail, trades and more.",
  keywords: ["Winnipeg jobs", "jobs in Winnipeg", "Winnipeg daily jobs", "Winnipeg shift work", "part-time jobs Winnipeg", "weekly jobs Winnipeg", "Winnipeg staffing", "Manitoba employment"],
};
export const revalidate = 60;

const industries = [
  "Construction & Trades", "Warehousing & Logistics", "Manufacturing",
  "Hospitality & Food Service", "Retail", "Healthcare Support",
  "Transportation", "Cleaning & Facilities", "Administration",
  "Landscaping & Seasonal", "Security", "Events",
];

export default async function JobsPage() {
  const jobs = await getJobListings();

  return (
    <main className="directoryPage jobsMarketplace">
      <nav className="nav wrap">
        <BrandLogo />
        <div className="navlinks">
          <a href="/">Choose division</a>
          <a href="/employer">For Employers</a>
          <a className="navcta" href="/jobs/post">Post a shift</a>
        </div>
      </nav>

      <section className="directoryHero jobsHero">
        <img className="jobsHeroPhoto" src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=85" alt="" aria-hidden="true" fetchPriority="high" />
        <div className="wrap">
          <div className="eyebrow">EMPLOYERS &amp; STAFFING · WINNIPEG, MANITOBA</div>
          <h1>Find the people.<br /><em>Find the work.</em></h1>
          <p>Browse Winnipeg jobs, daily shifts and weekly employment opportunities across construction, trades, warehousing, manufacturing, hospitality, retail and more.</p>
          <div className="jobsHeroVisual" aria-hidden="true">
            <div className="jobsHeroOrb" />
            <div className="jobsHeroGrid" />
            <div className="jobsHeroSlab jobsHeroSlabOne" />
            <div className="jobsHeroSlab jobsHeroSlabTwo" />
            <span className="jobsHeroIndex">WPG / WORKFORCE / 001</span>
            <span className="jobsHeroSignal">LOCAL WORK<br />IN MOTION</span>
          </div>
        </div>
      </section>

      <section className="jobsManifesto wrap">
        <div className="eyebrow muted">A CITY BUILT BY PEOPLE</div>
        <h2>Every shift moves<br /><em>Winnipeg forward.</em></h2>
        <p>From the trades and shop floors to hospitality, logistics and neighbourhood businesses, find opportunities that keep the city moving.</p>
      </section>

      <section className="jobsPhotoBand wrap" aria-label="Staffing and workforce in Winnipeg">
        <figure className="jobsPhotoCard jobsPhotoCardWide">
          <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85" alt="Staffing consultants meeting a candidate in a modern Winnipeg office" loading="lazy" />
          <figcaption><span>01 / PEOPLE &amp; OPPORTUNITY</span><strong>Good work starts with a conversation.</strong></figcaption>
        </figure>
        <figure className="jobsPhotoCard">
          <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=85" alt="Skilled tradespeople arriving for a shift at a Winnipeg industrial facility" loading="lazy" />
          <figcaption><span>02 / SKILLED WORKFORCE</span><strong>Built around the people who keep Winnipeg moving.</strong></figcaption>
        </figure>
      </section>

      <section className="industryBand">
        <div className="wrap">
          <div className="industryLabel">EXPLORE JOB CATEGORIES IN WINNIPEG</div>
          <div className="industryChips">{industries.map((industry) => <span key={industry}>{industry}</span>)}</div>
        </div>
      </section>

      <section className="wrap directoryContent"><JobsBoard jobs={jobs} /></section>

      <section className="crossLinkBanner staffingCrossLink">
        <div>
          <span className="eyebrow">NEED A DIFFERENT KIND OF HELP?</span>
          <h2>Looking for local services instead?</h2>
          <p>Explore local providers for home projects, repairs, cleaning and more in Winnipeg.</p>
        </div>
        <a href="/services">Explore Services &amp; Customers <span aria-hidden="true">↗</span></a>
      </section>
      <footer className="wrap footer"><p>Employers &amp; Staffing · Winnipeg</p></footer>
    </main>
  );
}
