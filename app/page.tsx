import { getServiceCategories } from "@/lib/db";

const fallbackCategories = [
  { icon: "🔧", name: "Home repairs", detail: "Repairs, fixtures and general maintenance" },
  { icon: "🧹", name: "Cleaning", detail: "Home, office and move-out cleaning" },
  { icon: "🌿", name: "Yard & outdoor", detail: "Lawn care, seasonal cleanup and snow" },
  { icon: "🚚", name: "Moving & delivery", detail: "Moving help, hauling and local delivery" },
  { icon: "⚡", name: "Electrical", detail: "Qualified electrical service providers" },
  { icon: "🚿", name: "Plumbing", detail: "Leaks, installations and plumbing repairs" },
];

export default async function Home() {
  const dbCategories = await getServiceCategories();
  const categories = dbCategories.length
    ? dbCategories.map((item) => ({
        icon: fallbackCategories.find((fallback) => fallback.name === item.name)?.icon ?? "🛠️",
        name: item.name,
        detail: item.description ?? "Find local professionals for this service.",
      }))
    : fallbackCategories;

  return (
    <main>
      <nav className="nav wrap"><a className="brand brandLockup" href="/" aria-label="Signal Services home"><img src="/signal-services-mark.svg" alt="" /><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><div className="navlinks"><a href="/services">Services Offered</a><a href="/jobs">Jobs &amp; Shifts</a><a href="#how">How it works</a><a href="/auth/sign-in">Sign in</a><a className="navcta" href="/auth/sign-up">Create account</a></div></nav>
      <section className="hero"><div className="wrap heroInner"><div className="eyebrow"><span className="dot" /> LOCAL HELP. REAL PEOPLE.</div><h1>Find local work.<br/><em>Build something good.</em></h1><p className="lead">A community marketplace for daily shifts, weekly work and dependable local services — all in one place.</p><div className="heroActions"><a className="button primary" href="/jobs">Find local work <span>↗</span></a><a className="textlink" href="/jobs/post">Post a job →</a><a className="textlink" href="/request">Post a job request →</a><a className="textlink" href="/join">Become a provider <span>→</span></a></div><div className="heroNote">Built around local opportunity, trusted service and getting things done.</div></div></section>
      <section className="services wrap" id="services"><div className="sectionTop"><div><div className="eyebrow muted">WHAT DO YOU NEED DONE?</div><h2>Find help for the <em>work that matters.</em></h2></div><p>From quick fixes to bigger projects, find the right kind of help for your next job.</p></div><div className="grid">{categories.map((item) => <a className="service" href="/services" key={item.name}><div className="serviceIcon">{item.icon}</div><h3>{item.name}</h3><p>{item.detail}</p><span className="arrow">↗</span></a>)}</div></section>
      <section className="how" id="how"><div className="wrap howInner"><div><div className="eyebrow">STRAIGHTFORWARD BY DESIGN</div><h2>Good work starts<br/>with a <em>connection.</em></h2></div><div className="steps"><div><b>01</b><span><strong>Find your service</strong><small>Explore the type of help you need.</small></span></div><div><b>02</b><span><strong>Connect with a provider</strong><small>Discuss the job, timing and details directly.</small></span></div><div><b>03</b><span><strong>Get it done</strong><small>Work together and get the job across the line.</small></span></div></div></div></section>
      <footer className="wrap footer"><a className="brand" href="#">STONE <span>&amp; SIGNAL</span></a><p>Local connections. Work that gets done.</p><small>© {new Date().getFullYear()} Signal Services</small></footer>
    </main>
  );
}
