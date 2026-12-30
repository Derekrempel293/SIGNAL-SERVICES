import type { Metadata } from "next";
import { getServiceListings } from "@/lib/db";
import ServiceFilters from "./service-filters";
import { BrandLogo } from "../components/brand-logo";
import DivisionVisuals from "../components/division-visuals";
export const metadata: Metadata = {
  title: "Local Services in Winnipeg | Find Trusted Service Providers",
  description: "Find local service providers in Winnipeg for home repairs, cleaning, yard care, moving, plumbing, electrical work and business services. Explore providers and request help.",
  keywords: ["Winnipeg services", "local services Winnipeg", "Winnipeg service providers", "handyman Winnipeg", "cleaning services Winnipeg", "yard care Winnipeg", "moving services Winnipeg", "plumber Winnipeg", "electrician Winnipeg"],
};
export const revalidate = 60;
export default async function ServicesPage() {
  const listings = await getServiceListings();
  return <main className="directoryPage servicesMarketplace">
    <nav className="nav wrap"><BrandLogo /><div className="navlinks"><a href="/">Choose division</a><a href="/request">Request a service</a><a href="/account">Account</a><a className="navcta" href="/join">List your services</a></div></nav>
    <section className="directoryHero"><div className="directoryHeroPhoto" aria-hidden="true"><img src="https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1400&q=85" alt="" fetchPriority="high"/></div><div className="wrap"><div className="eyebrow">SERVICES &amp; CUSTOMERS · WINNIPEG, MANITOBA</div><h1>Find the right help<br/><em>for your next project.</em></h1><p>Explore local Winnipeg service providers for home repairs, cleaning, yard care, moving, plumbing, electrical work and business projects. Compare offerings and connect about the work you need done.</p></div></section>
    <DivisionVisuals theme="services" eyebrow="Winnipeg / homes, businesses & skilled hands" heading="Local expertise. Real places." description="A service network built around the homes, storefronts and neighbourhoods of Winnipeg — with practical work shown in its real local setting." featureImage="https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1400&q=85" featureAlt="Professional electrician completing a home repair" featureLabel="Home repair & skilled trades" landmarks={[{src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/300_Main_%28Winnipeg%2C_MB%29.jpg/960px-300_Main_%28Winnipeg%2C_MB%29.jpg",alt:"300 Main tower in downtown Winnipeg",label:"300 Main"},{src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Hargrave_St._Market%2C_Winnipeg.jpg/960px-Hargrave_St._Market%2C_Winnipeg.jpg",alt:"True North Square in Winnipeg",label:"True North Square"},{src:"https://upload.wikimedia.org/wikipedia/commons/f/fb/Canadian_Museum_for_Human_Rights_and_downtown_Winnipeg_skyline_at_night%2C_Manitoba%2C_Canada.jpg",alt:"Canadian Museum for Human Rights in Winnipeg",label:"The Winnipeg skyline"}]} />
    <section className="wrap directoryContent"><ServiceFilters listings={listings} /></section><section className="wrap crossLinkBanner servicesCrossLink"><div><span className="eyebrow">LOOKING FOR WORK OR STAFF?</span><h2>Explore jobs and staffing opportunities.</h2><p>Browse daily shifts and weekly employment opportunities in Winnipeg, or connect with local employers.</p></div><a href="/jobs">Explore Employers &amp; Staffing <span aria-hidden="true">↗</span></a></section>
    <footer className="wrap footer"><p>Services &amp; Customers · Winnipeg</p><small>© {new Date().getFullYear()} Signal Services</small></footer>
  </main>;
}
