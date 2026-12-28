import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Winnipeg Freelancers, Music Lessons, Fitness & Dance",
  description: "Find Winnipeg freelancers, creative professionals, music teachers, tutors, fitness coaches, dance instructors and wellness providers. Request a service or apply to offer your skills.",
  keywords: ["Winnipeg freelancers", "freelance services Winnipeg", "music lessons Winnipeg", "guitar lessons Winnipeg", "piano lessons Winnipeg", "tutoring Winnipeg", "fitness coach Winnipeg", "dance lessons Winnipeg", "meditation Winnipeg", "skills coaching Winnipeg"],
  alternates: { canonical: "/freelance" },
  openGraph: { type: "website", locale: "en_CA", title: "Winnipeg Freelancers, Lessons & Coaching | STONE & SIGNAL", description: "Discover creative freelancers, music lessons, tutoring, fitness, dance and wellness providers in Winnipeg." },
  twitter: { card: "summary", title: "Winnipeg Freelancers, Lessons & Coaching | STONE & SIGNAL", description: "Discover creative freelancers, music lessons, tutoring, fitness, dance and wellness providers in Winnipeg." },
};

const categories = [
  { title: "Creative & design", detail: "Graphic design, illustration, logos and creative projects.", label: "DESIGN" },
  { title: "Technology & digital", detail: "Websites, software help, digital setup and technical support.", label: "TECH" },
  { title: "Writing & translation", detail: "Copywriting, editing, resumes and translation projects.", label: "WORDS" },
  { title: "Marketing & social media", detail: "Content, social media support, campaigns and promotion.", label: "GROWTH" },
  { title: "Photography & video", detail: "Portraits, events, product photos and video editing.", label: "MEDIA" },
  { title: "Music lessons", detail: "Guitar, piano, voice, drums, theory and other instruments.", label: "MUSIC" },
  { title: "Tutoring & education", detail: "School subjects, languages, exam preparation and practical skills.", label: "LEARN" },
  { title: "Fitness coaching", detail: "Personal training, group fitness and movement coaching.", label: "FITNESS" },
  { title: "Dance instruction", detail: "Private lessons, group classes and choreography.", label: "DANCE" },
  { title: "Meditation & mindfulness", detail: "Guided meditation, mindfulness sessions and relaxation skills.", label: "WELLNESS" },
  { title: "Personal coaching", detail: "Goal setting, accountability and personal development.", label: "COACHING" },
  { title: "Business & admin", detail: "Virtual assistance, bookkeeping support and business organization.", label: "BUSINESS" },
];

export default function FreelancePage() {
  return <main className="newDivisionPage freelanceTheme">
    <header className="newDivisionNav"><Link href="/" className="newDivisionBrand"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/>STONE <b>&amp; SIGNAL</b></Link><Link href="/">All divisions ↗</Link></header>
    <section className="newDivisionHero photoNewDivisionHero"><img className="newDivisionHeroPhoto" src="https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=1600&q=82" alt="Musician playing an acoustic guitar" fetchPriority="high"/>
      <div className="newDivisionEyebrow">DIVISION 05 · FREELANCE, SKILLS &amp; LIFESTYLE · WINNIPEG</div>
      <h1>Share what you do.<br/><em>Learn what you love.</em></h1>
      <p>Discover independent professionals, book creative help, learn a new skill or connect with instructors and coaches for online or in-person sessions.</p>
      <div className="newDivisionTags"><span>Creative services</span><span>Technology</span><span>Music lessons</span><span>Tutoring</span><span>Fitness</span><span>Dance</span><span>Mindfulness</span></div>
      <div className="newDivisionActions"><Link href="/join">Offer your skills ↗</Link><Link href="/request">Request a service ↗</Link></div>
    </section>
    <section className="newDivisionSections">
      <h2>Find your next <em>good connection.</em></h2>
      <div className="newDivisionTiles">{categories.map((category) => <article key={category.title}>
        <b>{category.label}</b><h3>{category.title}</h3><p>{category.detail}</p>
        <Link href={`/request?category=${encodeURIComponent(category.title)}&title=${encodeURIComponent(category.title)}&area=Winnipeg`}>Request this service ↗</Link>
      </article>)}</div>
    </section>
    <nav className="divisionCrossLinks"><span>Explore the STONE &amp; SIGNAL network</span><Link href="/jobs">Staffing</Link><Link href="/services">Services</Link><Link href="/media">Media</Link><Link href="/mobility">Mobility</Link></nav>
    <footer className="divisionFooter wrap"><a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><span>Local connections. Work that gets done.</span><span>© {new Date().getFullYear()}</span></footer>
  </main>;
}
