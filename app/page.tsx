import Link from "next/link";

const divisions = [
  {name:"Employers",second:"& Staffing",eyebrow:"FOR EMPLOYERS & WORKERS",description:"Post shifts, find workers and explore daily or weekly opportunities across a wide range of industries.",tags:["Construction","Warehousing","Manufacturing","Hospitality","Retail","Healthcare support","Transportation","Trades"],href:"/jobs",action:"Enter Staffing",className:"staffingCard",note:"BLACK · ORANGE · CREAM"},
  {name:"Services",second:"& Customers",eyebrow:"FOR CUSTOMERS & PROVIDERS",description:"Find local help, explore service providers and request work for your home or business.",tags:["Home repairs","Cleaning","Yard care","Moving","Electrical","Plumbing"],href:"/services",action:"Explore Services",className:"servicesCard",note:"SLATE · STONE"},
  {name:"Media",second:"& Advertising",eyebrow:"FOR BRANDS & BUSINESSES",description:"Build your presence with branding, websites, creative campaigns, content and lead-generation services.",tags:["Branding","Websites","Graphic design","Social media","Advertising","Lead generation"],href:"/media",action:"Explore Media",className:"mediaCard",note:"MIDNIGHT BLUE · ELECTRIC BLUE"},
  {name:"Mobility",second:"& Delivery",eyebrow:"FOR RIDERS, DRIVERS & MOVERS",description:"A future-ready hub for passenger rides, local deliveries and vehicle-sized moving services.",tags:["Passenger rides","Packages","Furniture","Cargo vans","Moving trucks","Scheduled trips"],href:"/mobility",action:"Explore Mobility",className:"mobilityCard",note:"EMERALD · LIME · CHARCOAL"},
  {name:"Freelance",second:"Skills & Lifestyle",eyebrow:"FOR TALENT & LEARNERS",description:"Discover independent professionals, creative services, lessons, coaching and ways to learn new skills.",tags:["Creative","Technology","Tutoring","Music lessons","Fitness","Dance & wellness"],href:"/freelance",action:"Explore Freelance",className:"freelanceCard",note:"DEEP PURPLE · LAVENDER"}
];

const cardImages = [
  <img className="divisionCardImage" src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=85" alt="Construction professionals at work" loading="lazy"/>,
  <img className="divisionCardImage" src="https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1400&q=85" alt="Professional electrician completing a home repair" loading="lazy"/>,
  <img className="divisionCardImage" src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85" alt="Creative media and advertising studio" loading="lazy"/>,
  <img className="divisionCardImage" src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=85" alt="Modern vehicle for local mobility" loading="lazy"/>,
  <img className="divisionCardImage" src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85" alt="Independent creative professionals collaborating" loading="lazy"/>
];

export default function Home() {
  return <main className="divisionHome">
    <header className="divisionHeader wrap"><a className="brand brandLockup" href="/"><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><span className="divisionTag">WINNIPEG · LOCAL CONNECTIONS</span></header>
    <section className="divisionIntro wrap"><div className="eyebrow">FIVE CONNECTED DIVISIONS</div><h1>One name.<br/><em>Five ways forward.</em></h1><p>Choose the experience that fits what you need. Each division has its own focus and identity, connected through the STONE &amp; SIGNAL network.</p></section>
    <section className="futureCityHero wrap" aria-label="Futuristic Winnipeg skyline">
      <div className="futureCityPhoto" role="img" aria-label="Canadian Museum for Human Rights and downtown Winnipeg skyline at night">
        <img className="futureCityImg" src="https://upload.wikimedia.org/wikipedia/commons/f/fb/Canadian_Museum_for_Human_Rights_and_downtown_Winnipeg_skyline_at_night%2C_Manitoba%2C_Canada.jpg" alt="Futuristic Winnipeg-inspired city skyline at night" fetchPriority="high"/><div className="futureCityCopy"><span>WINNIPEG · MANITOBA · THE FUTURE</span><h2>A city with<br/><em>a signal.</em></h2><p>Recognizable Winnipeg. Reimagined after dark.</p></div>
        <div className="futureCityCoordinates">49°53′N&nbsp; 97°08′W <b>///</b> PRAIRIE CITY NETWORK</div>
      </div>
      <div className="futurePhotoCredit">Original Winnipeg night photograph by Ethan Sahagun · <a href="https://commons.wikimedia.org/wiki/File:Canadian_Museum_for_Human_Rights_and_downtown_Winnipeg_skyline_at_night,_Manitoba,_Canada.jpg" target="_blank" rel="noreferrer">CC BY 4.0 · Wikimedia Commons</a>. Cinematic colour treatment added for STONE &amp; SIGNAL.</div>
    </section>
    <section className="winnipegFuture wrap" aria-labelledby="winnipeg-future-title">
      <div className="futureSectionHead">
        <div><div className="eyebrow">THE CITY WE CALL HOME · REIMAGINED</div><h2 id="winnipeg-future-title">Winnipeg, <em>after dark.</em></h2></div>
        <p>Real places. A future-city atmosphere. The landmark silhouettes stay recognizable while the world around them gets more ambitious.</p>
      </div>
      <div className="futureLandmarkGrid">
        <article className="futureLandmark futureMuseum" style={{backgroundImage:"url(https://www.tourismwinnipeg.com/uploads/sv_images/simpleview-image-upload-c-fit-w-800-h-600-crm-winnipeg-CMHR0-cc6fc1a2-5056-a36a-097e685617aa36ec.t1637074760.jpg)"}}><img className="landmarkImage" src="https://www.tourismwinnipeg.com/uploads/sv_images/simpleview-image-upload-c-fit-w-800-h-600-crm-winnipeg-CMHR0-cc6fc1a2-5056-a36a-097e685617aa36ec.t1637074760.jpg" alt="Canadian Museum for Human Rights in Winnipeg" loading="lazy"/><span>01 / THE LANDMARK</span><h3>Canadian Museum<br/>for Human Rights</h3><small>Glass, light and a beacon above the river.</small></article>
        <article className="futureLandmark futureForks" style={{backgroundImage:"url(https://winnipegarchitecture.ca/wp-content/uploads/2025/05/forks42-scaled.jpg)"}}><img className="landmarkImage" src="https://winnipegarchitecture.ca/wp-content/uploads/2025/05/forks42-scaled.jpg" alt="The Forks in Winnipeg" loading="lazy"/><span>02 / THE MEETING PLACE</span><h3>The Forks</h3><small>Market tower, rail heritage and the riverfront.</small></article>
        <article className="futureLandmark futureRichardson" style={{backgroundImage:"url(https://www.mhs.mb.ca/docs/sites/images/richardsonbuilding2.jpg)"}}><img className="landmarkImage" src="https://www.mhs.mb.ca/docs/sites/images/richardsonbuilding2.jpg" alt="Richardson Building at Portage and Main in Winnipeg" loading="lazy"/><span>03 / THE DOWNTOWN ICON</span><h3>Richardson Building</h3><small>The unmistakable Portage & Main profile.</small></article>
        <article className="futureLandmark futureArena" style={{backgroundImage:"url(https://s3.amazonaws.com/cnp-production-assets/assets/venues/1173/parkmobilemain.png)"}}><img className="landmarkImage" src="https://s3.amazonaws.com/cnp-production-assets/assets/venues/1173/parkmobilemain.png" alt="Canada Life Centre arena in Winnipeg" loading="lazy"/><span>04 / THE ARENA DISTRICT</span><h3>Canada Life Centre</h3><small>Game-night energy, reimagined for the future.</small></article>
        <article className="futureLandmark futureTrueNorth" style={{backgroundImage:"url(https://www.pcl.com/content/dam/pcl-projects/project-main-photos/TrueNorthSquare_Winnipeg_BuildingsMajor_Main-77.jpg)"}}><img className="landmarkImage" src="https://www.pcl.com/content/dam/pcl-projects/project-main-photos/TrueNorthSquare_Winnipeg_BuildingsMajor_Main-77.jpg" alt="True North Square in downtown Winnipeg" loading="lazy"/><span>05 / THE NEW CORE</span><h3>True North Square</h3><small>Reflective towers and a high-tech public plaza.</small></article>
        <article className="futureLandmark future300" style={{backgroundImage:"url(https://arwebstore.blob.core.windows.net/livingat300main-ca/2025/01/Anthony-Urso-300-Main-59-1024x767.jpg)"}}><img className="landmarkImage" src="https://arwebstore.blob.core.windows.net/livingat300main-ca/2025/01/Anthony-Urso-300-Main-59-1024x767.jpg" alt="300 Main tower in Winnipeg" loading="lazy"/><span>06 / THE TOWER</span><h3>300 Main</h3><small>A modern vertical landmark on Main Street.</small></article>
      </div>
      <p className="futureImageNote">Winnipeg landmarks, photographed in the real city and presented through a cinematic, neon-lit future-city lens.</p>
    </section>
    <section className="divisionChoices divisionChoicesFive wrap">
      {divisions.map(d=><article className={`divisionCard ${d.className}`} key={d.href}>{cardImages[d.href === "/jobs" ? 0 : d.href === "/services" ? 1 : d.href === "/media" ? 2 : d.href === "/mobility" ? 3 : 4]}<div className="divisionCardShade" aria-hidden="true"/><div className="divisionEyebrow">{d.eyebrow}</div><h2>{d.name}<br/><em>{d.second}</em></h2><p>{d.description}</p><div className="divisionPills">{d.tags.map(x=><span key={x}>{x}</span>)}</div><Link className="divisionButton" href={d.href}>{d.action} <b>↗</b></Link><small>{d.note}</small></article>)}
    </section>
    <footer className="divisionFooter wrap"><span>STONE &amp; SIGNAL</span><span>Local connections. Work that gets done.</span><span>© {new Date().getFullYear()}</span></footer>
  </main>;
}
