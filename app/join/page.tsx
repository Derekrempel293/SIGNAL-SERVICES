"use client";

import { FormEvent, useState } from "react";

const providerCategories = [
  "Home repairs", "Cleaning", "Yard & outdoor", "Moving & delivery", "Electrical", "Plumbing",
  "Creative & design", "Technology & digital", "Writing & translation", "Marketing & social media",
  "Photography & video", "Music lessons", "Tutoring & education", "Fitness coaching",
  "Dance instruction", "Meditation & mindfulness", "Personal coaching", "Business & admin",
  "Mobility & delivery provider interest", "Other",
];

export default function JoinPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setStatus("sending"); setMessage("");
    const formElement = event.currentTarget;
    const payload = Object.fromEntries(new FormData(formElement).entries());
    try {
      const response = await fetch("/api/provider-applications", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We couldn't send your application.");
      setStatus("success"); setMessage("Thanks — your provider application has been received. We'll follow up by email."); formElement.reset();
    } catch (error) { setStatus("error"); setMessage(error instanceof Error ? error.message : "Please try again later."); }
  }
  return <main>
    <nav className="nav wrap"><a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><div className="navlinks"><a href="/">Home</a><a href="/services">Services</a><a href="/freelance">Freelance &amp; Skills</a><a href="/mobility">Mobility</a><a href="/account">Account</a></div></nav>
    <section className="directoryHero"><div className="wrap"><div className="eyebrow muted">GROW YOUR LOCAL BUSINESS</div><h1>Bring your work<br/><em>to the community.</em></h1><p>Tell us what you offer. Apply to join the STONE &amp; SIGNAL network as a local service provider, freelancer, instructor, coach or mobility provider.</p></div></section>
    <section className="wrap joinContent">
      <div className="joinIntro"><div className="eyebrow muted">PROVIDER APPLICATION</div><h2>Let's get you <em>listed.</em></h2><p>Submitting this form is an expression of interest, not a guarantee of approval or a paid booking. You remain responsible for applicable licensing, insurance, qualifications and the work you perform. Mobility applicants must meet all applicable driver, vehicle and commercial insurance requirements before any transport service is activated.</p></div>
      <form className="joinForm" onSubmit={submit}>
        <div className="formRow"><label>Full name<input name="fullName" required minLength={2} maxLength={100} autoComplete="name" /></label><label>Email address<input name="email" type="email" required maxLength={254} autoComplete="email" /></label></div>
        <label>Business name (if applicable)<input name="businessName" maxLength={120} autoComplete="organization" /></label>
        <div className="formRow"><label>What do you offer?<select name="category" required defaultValue=""><option value="" disabled>Select a category</option>{providerCategories.map((category) => <option key={category}>{category}</option>)}</select></label><label>Service area<input name="serviceArea" required maxLength={120} placeholder="City or neighbourhood" /></label></div>
        <label>Tell us about your services<textarea name="details" required minLength={20} maxLength={2000} rows={5} placeholder="What do you offer? Include experience, qualifications, packages or lesson formats. Mobility providers can include vehicle type and intended service area." /></label>
        <label className="consent"><input type="checkbox" name="consent" value="yes" required /> I agree that STONE &amp; SIGNAL may use this information to review my application and contact me about joining the directory.</label>
        <label className="consent"><input type="checkbox" name="publicListingConsent" value="yes" /> If approved, I also agree that my name or business name, service category, service area and service description may be displayed publicly in the STONE &amp; SIGNAL directory. I understand this is optional and can be withheld.</label>
        <label className="honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
        <button className="button primary" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Submit application"} <span>↗</span></button>
        {message ? <p className={status === "success" ? "formMessage success" : "formMessage error"} role="status">{message}</p> : null}
      </form>
    </section>
<nav className="divisionCrossLinks"><span>Explore all STONE &amp; SIGNAL divisions</span><a href="/jobs">Staffing</a><a href="/services">Services</a><a href="/media">Media &amp; Advertising</a><a href="/mobility">Mobility &amp; Delivery</a><a href="/freelance">Freelance &amp; Skills</a></nav>
        <footer className="wrap footer"><a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><p>Local connections. Work that gets done.</p><small>© {new Date().getFullYear()} STONE &amp; SIGNAL</small></footer>
  </main>;
}
