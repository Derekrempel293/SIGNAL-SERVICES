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
          <div className="abstractVisual abstractVisualFeature" aria-hidden="true" />
          <span className="visualFeatureIndex">FIELD / 01</span>
          <figcaption>
            <small>THE WORK, IN FOCUS</small>
            <strong>{featureLabel}</strong>
          </figcaption>
        </figure>
        {landmarks.slice(0, 3).map((landmark, index) => (
          <figure className={`visualLandmark visualLandmark-${index + 1}`} key={landmark.label}>
            <div className={`abstractVisual abstractVisualLandmark abstractVisualLandmark-${index + 1}`} aria-hidden="true" />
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
    </section>
  );
}
