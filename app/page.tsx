import Link from "next/link";

const divisions = [
  {name:"Employers",second:"& Staffing",eyebrow:"FOR EMPLOYERS & WORKERS",description:"Post shifts, find workers and explore daily or weekly opportunities across a wide range of industries.",tags:["Construction","Warehousing","Manufacturing","Hospitality","Retail","Healthcare support","Transportation","Trades"],href:"/jobs",action:"Enter Staffing",className:"staffingCard",note:"BLACK · ORANGE · CREAM"},
  {name:"Services",second:"& Customers",eyebrow:"FOR CUSTOMERS & PROVIDERS",description:"Find local help, explore service providers and request work for your home or business.",tags:["Home repairs","Cleaning","Yard care","Moving","Electrical","Plumbing"],href:"/services",action:"Explore Services",className:"servicesCard",note:"SLATE · STONE"},
  {name:"Media",second:"& Advertising",eyebrow:"FOR BRANDS & BUSINESSES",description:"Build your presence with branding, websites, creative campaigns, content and lead-generation services.",tags:["Branding","Websites","Graphic design","Social media","Advertising","Lead generation"],href:"/media",action:"Explore Media",className:"mediaCard",note:"MIDNIGHT BLUE · ELECTRIC BLUE"},
  {name:"Mobility",second:"& Delivery",eyebrow:"FOR RIDERS, DRIVERS & MOVERS",description:"A future-ready hub for passenger rides, local deliveries and vehicle-sized moving services.",tags:["Passenger rides","Packages","Furniture","Cargo vans","Moving trucks","Scheduled trips"],href:"/mobility",action:"Explore Mobility",className:"mobilityCard",note:"EMERALD · LIME · CHARCOAL"},
  {name:"Freelance",second:"Skills & Lifestyle",eyebrow:"FOR TALENT & LEARNERS",description:"Discover independent professionals, creative services, lessons, coaching and ways to learn new skills.",tags:["Creative","Technology","Tutoring","Music lessons","Fitness","Dance & wellness"],href:"/freelance",action:"Explore Freelance",className:"freelanceCard",note:"DEEP PURPLE · LAVENDER"}
];

export default function Home() {
  return <main className="divisionHome">
    <header className="divisionHeader wrap"><a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><span className="divisionTag">WINNIPEG · LOCAL CONNECTIONS</span></header>
    <section className="divisionIntro wrap"><div className="eyebrow">FIVE CONNECTED DIVISIONS</div><h1>One name.<br/><em>Five ways forward.</em></h1><p>Choose the experience that fits what you need. Each division has its own focus and identity, connected through the STONE &amp; SIGNAL network.</p></section>
    <section className="divisionChoices divisionChoicesFive wrap">
      {divisions.map(d=><article className={`divisionCard ${d.className}`} key={d.href}><div className="divisionEyebrow">{d.eyebrow}</div><h2>{d.name}<br/><em>{d.second}</em></h2><p>{d.description}</p><div className="divisionPills">{d.tags.map(x=><span key={x}>{x}</span>)}</div><Link className="divisionButton" href={d.href}>{d.action} <b>↗</b></Link><small>{d.note}</small></article>)}
    </section>
    <footer className="divisionFooter wrap"><a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><span>Local connections. Work that gets done.</span><span>© {new Date().getFullYear()}</span></footer>
  </main>;
}
