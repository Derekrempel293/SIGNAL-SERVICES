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
  { title:"Creative & design", detail:"Graphic design, illustration, logos and creative projects.", label:"DESIGN", image:"https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=1100&q=82", alt:"Colorful abstract artwork and painting", shape:"artCardTall" },
  { title:"Technology & digital", detail:"Websites, software help, digital setup and technical support.", label:"TECH", image:"https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1100&q=82", alt:"Creative technology circuit board", shape:"" },
  { title:"Writing & translation", detail:"Copywriting, editing, resumes and translation projects.", label:"WORDS", image:"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1100&q=82", alt:"Writer working at a desk", shape:"" },
  { title:"Marketing & social media", detail:"Content, social media support, campaigns and promotion.", label:"GROWTH", image:"https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1100&q=82", alt:"Digital marketing analytics on a screen", shape:"" },
  { title:"Photography & video", detail:"Portraits, events, product photos and video editing.", label:"MEDIA", image:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1100&q=82", alt:"Professional camera for photography", shape:"artCardWide" },
  { title:"Music lessons", detail:"Guitar, piano, voice, drums, theory and other instruments.", label:"MUSIC", image:"https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=1100&q=82", alt:"Musician playing an acoustic guitar", shape:"artCardTall" },
  { title:"Tutoring & education", detail:"School subjects, languages, exam preparation and practical skills.", label:"LEARN", image:"https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1100&q=82", alt:"Students learning together", shape:"" },
  { title:"Fitness coaching", detail:"Personal training, group fitness and movement coaching.", label:"FITNESS", image:"https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1100&q=82", alt:"Athlete training in a gym", shape:"" },
  { title:"Dance instruction", detail:"Private lessons, group classes and choreography.", label:"DANCE", image:"https://images.unsplash.com/photo-1504609813442-a8924e83f76e?auto=format&fit=crop&w=1100&q=82", alt:"Dancers performing on stage", shape:"artCardWide" },
  { title:"Meditation & mindfulness", detail:"Guided meditation, mindfulness sessions and relaxation skills.", label:"WELLNESS", image:"https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1100&q=82", alt:"Peaceful meditation setting", shape:"" },
  { title:"Personal coaching", detail:"Goal setting, accountability and personal development.", label:"COACHING", image:"https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1100&q=88", alt:"Confident business professional in a tailored dark suit", shape:"" },
  { title:"Business & admin", detail:"Virtual assistance, bookkeeping support and business organization.", label:"BUSINESS", image:"https://images.unsplash.com/photo-1521737711867-e3b97375b481?auto=format&fit=crop&w=1100&q=82", alt:"Small business team planning together", shape:"" },
];

export default function FreelancePage() {
  return <main className="newDivisionPage freelanceTheme freelanceExperience">
    <header className="newDivisionNav freelanceNav"><Link href="/" className="newDivisionBrand"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/>STONE <b>&amp; SIGNAL</b></Link><span className="freelanceNavNote">A MARKETPLACE FOR IDEAS, SKILLS &amp; EXPRESSION</span><Link href="/">All divisions ↗</Link></header>
    <section className="freelanceHero">
      <div className="freelanceHeroText"><div className="newDivisionEyebrow">DIVISION 05 · FREELANCE, SKILLS &amp; LIFESTYLE</div><p className="freelanceHeroOverline">MAKE SOMETHING OF YOUR TALENT</p><h1>Make room<br/>for <em>what moves you.</em></h1><p>Find your people, learn a new craft, share your talent or turn a skill into your next opportunity. From creative work to music, movement and mindful living.</p><div className="newDivisionActions"><Link href="/join">Share your skills ↗</Link><Link href="/request">Find a teacher or creator ↗</Link></div></div>
      <div className="freelanceHeroArt"><img className="freelanceHeroMainImage" src="https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=1500&q=88" alt="Musician playing guitar in an intimate creative setting"/><img className="freelanceHeroAccentImage" src="https://images.unsplash.com/photo-1504609813442-a8924e83f76e?auto=format&fit=crop&w=700&q=82" alt="Dance performance in motion"/><span className="freelanceArtStamp">CREATE<br/>LEARN<br/>MOVE</span></div>
    </section>
    <section className="freelanceManifesto"><span>YOUR NEXT CHAPTER CAN START WITH ONE SKILL.</span><p>Find a creative collaborator. Pick up an instrument. Get moving. Make space to reset. <em>There’s more than one way to grow.</em></p></section>
    <section className="freelanceDiscover"><div className="freelanceDiscoverHead"><div><span className="freelanceEyebrow">EXPLORE THE POSSIBILITIES</span><h2>Find your <em>kind of thing.</em></h2></div><p>Independent talent, lessons, coaching and experiences—connected in one creative community.</p></div>
      <div className="freelanceArtGrid">{categories.map((category,index)=><article className={`freelanceArtCard ${category.shape}`} key={category.title}><img src={category.image} alt={category.alt} loading="lazy"/><div className="freelanceArtShade"></div><div className="freelanceArtContent"><span>{category.label} / {(index+1).toString().padStart(2,"0")}</span><h3>{category.title}</h3><p>{category.detail}</p><Link href={`/request?category=${encodeURIComponent(category.title)}&title=${encodeURIComponent(category.title)}&area=Winnipeg`}>Explore this category ↗</Link></div></article>)}</div>
    </section>
    <section className="freelanceJoinBand"><div><span className="freelanceEyebrow">YOUR SKILL HAS A PLACE HERE</span><h2>Make your next move<br/><em>your own.</em></h2><p>Apply to offer lessons, creative services, coaching or other skills. Approved public listings help customers discover what you do.</p></div><div className="newDivisionActions"><Link href="/join">Become a provider ↗</Link><Link href="/community">Explore community resources ↗</Link></div></section>
    <nav className="divisionCrossLinks"><span>Explore the STONE &amp; SIGNAL network</span><Link href="/jobs">Staffing</Link><Link href="/services">Services</Link><Link href="/media">Media</Link><Link href="/mobility">Mobility</Link><Link href="/community">Community</Link></nav>
    <footer className="divisionFooter wrap"><a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><span>Local connections. Work that gets done.</span><span>© {new Date().getFullYear()}</span></footer>
  </main>;
}
