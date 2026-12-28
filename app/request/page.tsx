"use client";

import { FormEvent, useEffect, useState } from "react";

const requestCategories = [
  "Home repairs", "Cleaning", "Yard & outdoor", "Moving & delivery", "Electrical", "Plumbing",
  "Creative & design", "Technology & digital", "Writing & translation", "Marketing & social media",
  "Photography & video", "Music lessons", "Tutoring & education", "Fitness coaching",
  "Dance instruction", "Meditation & mindfulness", "Personal coaching", "Business & admin",
  "Passenger ride enquiry", "Other",
];

export default function RequestPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [prefill, setPrefill] = useState({ category: "", title: "", area: "" });
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setPrefill({ category: params.get("category") ?? "", title: params.get("title") ?? "", area: params.get("area") ?? "" });
  }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setStatus("sending"); setMessage("");
    const formElement = event.currentTarget;
    const payload = Object.fromEntries(new FormData(formElement).entries());
    try {
      const response = await fetch("/api/service-requests", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We couldn't send your request.");
      setStatus("success"); setMessage("Your request has been received. Our team will review it and contact you at the email you provided."); formElement.reset();
    } catch (error) { setStatus("error"); setMessage(error instanceof Error ? error.message : "Please try again later."); }
  }
  return <main>
    <nav className="nav wrap"><a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><div className="navlinks"><a href="/">Home</a><a href="/services">Browse services</a><a href="/freelance">Freelance &amp; Skills</a><a href="/mobility">Mobility</a><a className="navcta" href="/join">Join as a provider</a></div></nav>
    <section className="directoryHero"><div className="wrap"><div className="eyebrow muted">TELL US WHAT YOU NEED</div><h1>Describe the job.<br/><em>Find your help.</em></h1><p>Share a few details about the service, lesson or project you need. This sends a request for review; it is not yet a confirmed booking or a guarantee that a provider is available.</p></div></section>
    <section className="wrap joinContent">
      <div className="joinIntro"><div className="eyebrow muted">CUSTOMER REQUEST</div><h2>Start with the <em>details.</em></h2><p>Include the type of work, your general area and your preferred timing. Do not include payment card details, passwords or other sensitive information.</p></div>
      <form className="joinForm" onSubmit={submit} key={`${prefill.category}-${prefill.title}-${prefill.area}`}>
        <div className="formRow"><label>Your name<input name="fullName" required minLength={2} maxLength={100} autoComplete="name" /></label><label>Email address<input name="email" type="email" required maxLength={254} autoComplete="email" /></label></div>
        <div className="formRow"><label>What kind of help?<select name="category" required defaultValue={prefill.category}><option value="" disabled>Select a category</option>{requestCategories.map((category) => <option key={category}>{category}</option>)}</select></label><label>General service area<input name="serviceArea" required maxLength={120} placeholder="City or neighbourhood" defaultValue={prefill.area} /></label></div>
        <label>Brief job or project title<input name="title" required minLength={4} maxLength={120} placeholder="e.g. Beginner guitar lessons" defaultValue={prefill.title} /></label>
        <label>Describe what you need<textarea name="details" required minLength={20} maxLength={2500} rows={5} placeholder="Describe the work, skill level, approximate size and any useful details." /></label>
        <label>Preferred date (optional)<input name="preferredDate" type="date" /></label>
        <label className="consent"><input type="checkbox" name="consent" value="yes" required /> I agree that STONE &amp; SIGNAL may use these details to review my request and contact me about possible next steps.</label>
        <label className="honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
        <button className="button primary" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send request"} <span>↗</span></button>
        {message ? <p className={status === "success" ? "formMessage success" : "formMessage error"} role="status">{message}</p> : null}
      </form>
    </section>
<nav className="divisionCrossLinks"><span>Explore all STONE &amp; SIGNAL divisions</span><a href="/jobs">Staffing</a><a href="/services">Services</a><a href="/media">Media &amp; Advertising</a><a href="/mobility">Mobility &amp; Delivery</a><a href="/freelance">Freelance &amp; Skills</a></nav>
        <footer className="wrap footer"><a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><p>Local connections. Work that gets done.</p><small>© {new Date().getFullYear()} STONE &amp; SIGNAL</small></footer>
  </main>;
}
