type Landmark = {
  src: string;
  alt: string;
  label: string;
  detail?: string;
};

type Props = {
  theme: "staffing" | "services" | "media" | "mobility" | "freelance";
  eyebrow: string;
  heading: string;
  description: string;
  featureImage: string;
  featureAlt: string;
  featureLabel: string;
  landmarks: Landmark[];
};

export default function DivisionVisuals({
  theme,
  eyebrow,
  heading,
  description,
  featureImage,
  featureAlt,
  featureLabel,
  landmarks,
}: Props) {
  return (
    <section className={`divisionVisuals visualTheme-${theme}`} aria-label={`${heading} — Winnipeg visual showcase`}>
      <div className="visualsHeading">
        <div>
          <span className="visualsEyebrow">{eyebrow}</span>
          <h2>{heading}</h2>
        </div>
        <p>{description}</p>
      </div>
      <div className="visualsMosaic">
        <figure className="visualFeature">
          <img src={featureImage} alt={featureAlt} loading="lazy" />
          <span className="visualFeatureIndex">FIELD / 01</span>
          <figcaption>
            <small>THE WORK, IN FOCUS</small>
            <strong>{featureLabel}</strong>
          </figcaption>
        </figure>
        {landmarks.slice(0, 3).map((landmark, index) => (
          <figure className={`visualLandmark visualLandmark-${index + 1}`} key={landmark.label}>
            <img src={landmark.src} alt={landmark.alt} loading="lazy" />
            <figcaption>
              <small>WINNIPEG / 0{index + 2}</small>
              <strong>{landmark.label}</strong>
              {landmark.detail ? <span>{landmark.detail}</span> : null}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="visualsFootnote">
        <span>49°53′N · 97°08′W</span>
        <span>LOCAL WORK. LOCAL PEOPLE. ONE CONNECTED CITY.</span>
      </div>
      <p className="visualPhotoCredits">
        Winnipeg landmark photography: <a href="https://commons.wikimedia.org/wiki/File:The_Forks_Winnipeg.jpg" target="_blank" rel="noreferrer">The Forks — Wpg guy (CC BY 3.0)</a>;
        <a href="https://commons.wikimedia.org/wiki/File:Richardson_Building_(Winnipeg,_MB).jpg" target="_blank" rel="noreferrer">Richardson Building — Quintin Soloviev (CC BY 4.0)</a>;
        <a href="https://commons.wikimedia.org/wiki/File:Mts_centre.jpg" target="_blank" rel="noreferrer">Canada Life Centre — Krazytea (CC BY 3.0)</a>;
        <a href="https://commons.wikimedia.org/wiki/File:Hargrave_St._Market,_Winnipeg.jpg" target="_blank" rel="noreferrer">Hargrave St. Market — Samsmachado (CC BY 4.0)</a>;
        <a href="https://commons.wikimedia.org/wiki/File:300_Main_(Winnipeg,_MB).jpg" target="_blank" rel="noreferrer">300 Main — Quintin Soloviev (CC BY 4.0)</a>.
      </p>
    </section>
  );
}
