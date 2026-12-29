import type { Metadata } from "next";
import Link from "next/link";
import BudgetPlanner from "./budget-planner";
import styles from "./community.module.css";

export const metadata: Metadata = {
  title: "Learning, Community Support & Budget Planning",
  description: "Explore skills training, housing support pathways, money coaching and a practical monthly budget planner with STONE & SIGNAL in Winnipeg.",
  alternates: { canonical: "/community" },
};

const pathways = [
  { number: "01", label: "LEARN & CERTIFY", title: "Training that moves you forward", description: "Explore practical skills courses, safety training and certification pathways that can help you qualify for new work.", action: "Explore skills & lessons", href: "/freelance" },
  { number: "02", label: "HOUSING SUPPORT", title: "Find a steadier place to land", description: "A starting point for discovering rent assistance, housing supports and community programs. Eligibility and availability are set by each provider.", action: "Explore support pathways", href: "#housing" },
  { number: "03", label: "MONEY COACHING", title: "Make a plan with confidence", description: "Build everyday money skills, understand your spending and find guidance for setting realistic financial goals.", action: "Build a monthly budget", href: "#budget" },
];

export default function CommunityPage() {
  return <main className={styles.page}>
    <header className={styles.nav}>
      <Link href="/" className={styles.brand}><span className={styles.mark}>S<span>&</span>S</span><span>STONE <b>&amp; SIGNAL</b></span></Link>
      <nav aria-label="Community navigation"><Link href="/freelance">Skills &amp; lifestyle</Link><Link href="/jobs">Find work</Link><Link href="/">All divisions ↗</Link></nav>
    </header>

    <section className={styles.hero}>
      <div className={styles.heroGrid}></div>
      <div className={styles.heroCopy}>
        <span className={styles.eyebrow}>THE COMMUNITY SIGNAL / WINNIPEG</span>
        <p className={styles.kicker}>SKILLS. SUPPORT. STRONGER NEXT STEPS.</p>
        <h1>Build more than<br/><em>a workday.</em></h1>
        <p className={styles.lead}>A practical hub for learning new skills, finding community support and getting a clearer picture of your money—alongside the work and services marketplace.</p>
        <div className={styles.actions}><a href="#pathways">Explore resources <span>↓</span></a><a href="#budget">Open budget planner ↗</a></div>
      </div>
      <div className={styles.heroAside}><span>COMMUNITY / 01—04</span><strong>Make the next<br/>move count.</strong><small>WINNIPEG · MANITOBA · CANADA</small></div>
    </section>

    <section className={styles.pathways} id="pathways">
      <div className={styles.sectionHead}><div><span className={styles.eyebrow}>FOUR PATHWAYS</span><h2>Support for the<br/><em>whole picture.</em></h2></div><p>Work is one part of a bigger life. These pathways are designed to make useful information and practical tools easier to find.</p></div>
      <div className={styles.cards}>{pathways.map(item=><article className={styles.card} key={item.number}><span className={styles.cardNumber}>{item.number} / {item.label}</span><h3>{item.title}</h3><p>{item.description}</p><a href={item.href}>{item.action} <b>↗</b></a></article>)}
        <article className={styles.card}><span className={styles.cardNumber}>04 / EVERYDAY MONEY</span><h3>A budget you can actually use</h3><p>Put monthly income and everyday costs in one place. See what remains and adjust your plan as life changes.</p><a href="#budget">Open the budget planner <b>↗</b></a></article>
      </div>
    </section>

    <section className={styles.housing} id="housing">
      <div><span className={styles.eyebrow}>HOUSING &amp; RENT SUPPORT</span><h2>Find the right<br/><em>place to start.</em></h2></div>
      <div className={styles.housingCopy}><p>Housing programs can have different application windows, income rules and eligibility requirements. This hub will help people navigate those options without promising approval or availability.</p><div className={styles.notice}><b>RESOURCE DIRECTORY IN DEVELOPMENT</b><span>We are building a verified Winnipeg and Manitoba resource directory. STONE &amp; SIGNAL is not a landlord, housing authority or rent-benefit provider.</span></div><Link href="/request?category=Community%20support&title=Housing%20and%20rent%20support%20information&area=Winnipeg">Ask about a support resource ↗</Link></div>
    </section>

    <section className={styles.budgetSection} id="budget">
      <div className={styles.budgetIntro}><span className={styles.eyebrow}>A CLEARER VIEW OF YOUR MONTH</span><h2>Give your money<br/><em>a direction.</em></h2><p>Use this private, on-page planner to estimate your monthly income, costs and remaining balance. Your entries stay in this page and are not submitted.</p><div className={styles.budgetNote}>A planning tool, not financial, tax or debt advice.</div></div>
      <BudgetPlanner />
    </section>

    <section className={styles.providerBand}><div><span className={styles.eyebrow}>ARE YOU A TRAINER OR COMMUNITY ORGANIZATION?</span><h2>Put useful knowledge<br/>within reach.</h2><p>Training providers, coaches and community organizations can apply to be considered for the STONE &amp; SIGNAL network. Listings are reviewed before publication.</p></div><Link href="/join">Apply to join the network ↗</Link></section>
    <nav className={styles.crossLinks}><span>CONNECTED TO THE NETWORK</span><Link href="/jobs">Employers &amp; Staffing</Link><Link href="/services">Services &amp; Customers</Link><Link href="/media">Media &amp; Advertising</Link><Link href="/mobility">Mobility &amp; Delivery</Link><Link href="/freelance">Freelance &amp; Skills</Link></nav>
    <footer className={styles.footer}><Link href="/" className={styles.brand}><span className={styles.mark}>S<span>&</span>S</span><span>STONE <b>&amp; SIGNAL</b></span></Link><span>Local connections. Stronger next steps.</span><small>© {new Date().getFullYear()} STONE &amp; SIGNAL</small></footer>
  </main>;
}
