import Link from "next/link";
import { BrandLogo } from "./components/brand-logo";

const divisions = [
  {name:"Employers",second:"& Staffing",eyebrow:"FOR EMPLOYERS & WORKERS",description:"Post shifts, find workers and explore daily or weekly opportunities across a wide range of industries.",tags:["Construction","Warehousing","Manufacturing","Hospitality","Retail","Healthcare support","Transportation","Trades"],href:"/jobs",action:"Enter Staffing",className:"staffingCard",note:"BLACK · ORANGE · CREAM"},
  {name:"Services",second:"& Customers",eyebrow:"FOR CUSTOMERS & PROVIDERS",description:"Find local help, explore service providers and request work for your home or business.",tags:["Home repairs","Cleaning","Yard care","Moving","Electrical","Plumbing"],href:"/services",action:"Explore Services",className:"servicesCard",note:"SLATE · STONE"},
  {name:"Media",second:"& Advertising",eyebrow:"FOR BRANDS & BUSINESSES",description:"Build your presence with branding, websites, creative campaigns, content and lead-generation services.",tags:["Branding","Websites","Graphic design","Social media","Advertising","Lead generation"],href:"/media",action:"Explore Media",className:"mediaCard",note:"MIDNIGHT BLUE · ELECTRIC BLUE"},
  {name:"Mobility",second:"& Delivery",eyebrow:"FOR RIDERS, DRIVERS & MOVERS",description:"A future-ready hub for passenger rides, local deliveries and vehicle-sized moving services.",tags:["Passenger rides","Packages","Furniture","Cargo vans","Moving trucks","Scheduled trips"],href:"/mobility",action:"Explore Mobility",className:"mobilityCard",note:"EMERALD · LIME · CHARCOAL"},
  {name:"Freelance",second:"Skills & Lifestyle",eyebrow:"FOR TALENT & LEARNERS",description:"Discover independent professionals, creative services, lessons, coaching and ways to learn new skills.",tags:["Creative","Technology","Tutoring","Music lessons","Fitness","Dance & wellness"],href:"/freelance",action:"Explore Freelance",className:"freelanceCard",note:"DEEP PURPLE · LAVENDER"}
];
const divisionImages: Record<string,string> = {
  staffingCard: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=85",
  servicesCard: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1400&q=85",
  mediaCard: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85",
  mobilityCard: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=85",
  freelanceCard: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85",
};

export default function Home() {
  return <main className="divisionHome">
    <header className="divisionHeader wrap"><BrandLogo /><span className="divisionTag">WINNIPEG · LOCAL CONNECTIONS</span></header>
    <section className="divisionIntro wrap"><div className="eyebrow">FIVE CONNECTED DIVISIONS</div><h1>One name.<br/><em>Five ways forward.</em></h1><p>Choose the experience that fits what you need. Each division has its own focus and identity, connected through the STONE &amp; SIGNAL network.</p></section>
    <section className="futureCityHero wrap" aria-label="Abstract Winnipeg-inspired city composition">
      <div className="futureCityPhoto"><img className="futureCityImg" src="https://upload.wikimedia.org/wikipedia/commons/f/fb/Canadian_Museum_for_Human_Rights_and_downtown_Winnipeg_skyline_at_night%2C_Manitoba%2C_Canada.jpg" alt="Canadian Museum for Human Rights and downtown Winnipeg skyline at night" fetchPriority="high"/><div className="futureCityCopy"><span>WINNIPEG · MANITOBA · THE FUTURE</span><h2>A city with<br/><em>a signal.</em></h2><p>Winnipeg, translated into light, geometry and signal.</p></div>
        <div className="futureCityCoordinates">49°53′N&nbsp; 97°08′W <b>///</b> PRAIRIE CITY NETWORK</div>
      </div>
    </section>
    <section className="winnipegFuture wrap" aria-labelledby="winnipeg-future-title">
      <div className="futureSectionHead">
        <div><div className="eyebrow">THE CITY WE CALL HOME · REIMAGINED</div><h2 id="winnipeg-future-title">Winnipeg, <em>after dark.</em></h2></div>
        <p>A Winnipeg-inspired visual language built from architectural rhythm, abstract silhouettes, light and spatial geometry.</p>
      </div>
      <div className="futureLandmarkGrid">
        <article className="futureLandmark futureMuseum"><img className="landmarkImage" src="https://upload.wikimedia.org/wikipedia/commons/f/fb/Canadian_Museum_for_Human_Rights_and_downtown_Winnipeg_skyline_at_night%2C_Manitoba%2C_Canada.jpg" alt="Canadian Museum for Human Rights in Winnipeg" loading="lazy"/><span>01 / THE LANDMARK</span><h3>Canadian Museum<br/>for Human Rights</h3><small>Glass, light and a beacon above the river.</small></article>
        <article className="futureLandmark futureForks"><img className="landmarkImage" src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/The_Forks_Winnipeg.jpg/960px-The_Forks_Winnipeg.jpg" alt="The Forks riverfront in Winnipeg" loading="lazy"/><span>02 / THE MEETING PLACE</span><h3>The Forks</h3><small>Market tower, rail heritage and the riverfront.</small></article>
        <article className="futureLandmark futureRichardson"><img className="landmarkImage" src="https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Richardson_Building_%28Winnipeg%2C_MB%29.jpg/960px-Richardson_Building_%28Winnipeg%2C_MB%29.jpg" alt="Richardson Building at Portage and Main in Winnipeg" loading="lazy"/><span>03 / THE DOWNTOWN ICON</span><h3>Richardson Building</h3><small>The unmistakable Portage & Main profile.</small></article>
        <article className="futureLandmark futureArena"><img className="landmarkImage" src="https://upload.wikimedia.org/wikipedia/commons/2/26/Mts_centre.jpg" alt="Canada Life Centre in downtown Winnipeg" loading="lazy"/><span>04 / THE ARENA DISTRICT</span><h3>Canada Life Centre</h3><small>Game-night energy, reimagined for the future.</small></article>
        <article className="futureLandmark futureTrueNorth"><img className="landmarkImage" src="https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Hargrave_St._Market%2C_Winnipeg.jpg/960px-Hargrave_St._Market%2C_Winnipeg.jpg" alt="True North Square in Winnipeg" loading="lazy"/><span>05 / THE NEW CORE</span><h3>True North Square</h3><small>Reflective towers and a high-tech public plaza.</small></article>
        <article className="futureLandmark future300"><img className="landmarkImage" src="https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/300_Main_%28Winnipeg%2C_MB%29.jpg/960px-300_Main_%28Winnipeg%2C_MB%29.jpg" alt="300 Main tower in Winnipeg" loading="lazy"/><span>06 / THE TOWER</span><h3>300 Main</h3><small>A modern vertical landmark on Main Street.</small></article>
      </div>
      <p className="futureImageNote">Six abstract architectural studies inspired by Winnipeg’s skyline, riverfront, downtown grid and civic landmarks.</p>
    </section>
    <section className="divisionChoices divisionChoicesFive wrap">
      {divisions.map(d=><article className={`divisionCard ${d.className}`} key={d.href}><img className="divisionCardImage" src={divisionImages[d.className]} alt="" aria-hidden="true" loading="lazy"/><div className="divisionCardShade" aria-hidden="true"/><div className="divisionEyebrow">{d.eyebrow}</div><h2>{d.name}<br/><em>{d.second}</em></h2><p>{d.description}</p><div className="divisionPills">{d.tags.map(x=><span key={x}>{x}</span>)}</div><Link className="divisionButton" href={d.href}>{d.action} <b>↗</b></Link><small>{d.note}</small></article>)}
    </section>
    <footer className="divisionFooter wrap"><span>WINNIPEG · MANITOBA</span><span>Local connections. Work that gets done.</span><span className="homeLegalLinks"><Link href="/terms">Terms</Link><Link href="/privacy">Privacy</Link><span>© {new Date().getFullYear()}</span></span><p className="homePhotoCredits">Winnipeg photo credits: <a href="https://commons.wikimedia.org/wiki/File:The_Forks_Winnipeg.jpg" target="_blank" rel="noreferrer">The Forks — Wpg guy</a> · <a href="https://commons.wikimedia.org/wiki/File:Richardson_Building_(Winnipeg,_MB).jpg" target="_blank" rel="noreferrer">Richardson Building — Quintin Soloviev</a> · <a href="https://commons.wikimedia.org/wiki/File:Mts_centre.jpg" target="_blank" rel="noreferrer">Canada Life Centre — Krazytea</a> · <a href="https://commons.wikimedia.org/wiki/File:Hargrave_St._Market,_Winnipeg.jpg" target="_blank" rel="noreferrer">Hargrave St. Market — Samsmachado</a> · <a href="https://commons.wikimedia.org/wiki/File:300_Main_(Winnipeg,_MB).jpg" target="_blank" rel="noreferrer">300 Main — Quintin Soloviev</a>. License details are on each source page.</p></footer>
  </main>;
}
