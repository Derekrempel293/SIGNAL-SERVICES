"use client";

export default function JobApplicationError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main><section className="directoryHero"><div className="wrap"><div className="eyebrow muted">WORKER APPLICATION</div><h1>We hit a<br/><em>temporary issue.</em></h1><p>Your application has not been submitted. Please try again.</p><button className="button primary" type="button" onClick={() => reset()}>Try again ↗</button></div></section></main>;
}
