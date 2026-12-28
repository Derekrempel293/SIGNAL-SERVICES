import Link from "next/link";

const staffingIndustries = ["Construction & trades","Warehousing & logistics","Manufacturing","Hospitality & food service","Retail","Healthcare support","Transportation","Cleaning & facilities","Administration","Landscaping & seasonal work"];
const serviceCategories = ["Home repairs","Cleaning","Yard & outdoor","Moving & delivery","Electrical","Plumbing"];

export default function Home() {
  return <main className="divisionHome">
    <header className="divisionHeader wrap"><a className="brand brandLockup" href="/"><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><span className="divisionTag">WINNIPEG · LOCAL CONNECTIONS</span></header>
    <section className="divisionIntro wrap"><div className="eyebrow">TWO DISTINCT WAYS TO CONNECT</div><h1>One name.<br/><em>Two clear destinations.</em></h1><p>Choose the experience that fits what you need. Staffing and employer hiring live separately from customer services and local providers.</p></section>
    <section className="divisionChoices wrap">
      <article className="divisionCard staffingCard"><div className="divisionEyebrow">FOR EMPLOYERS &amp; WORKERS</div><h2>Employers<br/><em>&amp; Staffing</em></h2><p>Post shifts, find workers and explore opportunities across a wide range of industries.</p><div className="divisionPills">{staffingIndustries.map(x=><span key={x}>{x}</span>)}</div><Link className="divisionButton" href="/jobs">Enter Staffing <b>↗</b></Link><small>Dedicated black, orange and cream experience</small></article>
      <article className="divisionCard servicesCard"><div className="divisionEyebrow">FOR CUSTOMERS &amp; SERVICE PROVIDERS</div><h2>Services<br/><em>&amp; Customers</em></h2><p>Find trusted local help, explore service providers and request work for your home or business.</p><div className="divisionPills">{serviceCategories.map(x=><span key={x}>{x}</span>)}</div><Link className="divisionButton" href="/services">Explore Services <b>↗</b></Link><small>Dedicated slate and stone experience</small></article>
    </section>
    <footer className="divisionFooter wrap"><span>STONE &amp; SIGNAL</span><span>Local connections. Work that gets done.</span><span>© {new Date().getFullYear()}</span></footer>
  </main>;
}
