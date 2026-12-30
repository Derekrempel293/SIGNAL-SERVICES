"use client";

import { FormEvent, useState } from "react";

export default function JoinPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const payload = Object.fromEntries(form.entries());
    try {
      const response = await fetch("/api/provider-applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We couldn't send your application.");
      setStatus("success");
      setMessage("Thanks — your provider application has been received. We'll follow up by email.");
      formElement.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Please try again later.");
    }
  }

  return (
    <main>
      <nav className="nav wrap"><a className="brand" href="/">STONE <span>&amp; SIGNAL</span></a><div className="navlinks"><a href="/">Home</a><a href="/services">Services</a><a href="/account">Account</a><a href="/jobs/post">Post a shift</a></div></nav>
      <section className="directoryHero"><div className="wrap"><div className="eyebrow muted">GROW YOUR LOCAL BUSINESS</div><h1>Bring your work<br/><em>to the community.</em></h1><p>Tell us about your services. Our team will review your information and contact you about joining the STONE & SIGNAL directory.</p></div></section>
      <section className="wrap joinContent">
        <div className="joinIntro"><div className="eyebrow muted">PROVIDER APPLICATION</div><h2>Let's get you <em>listed.</em></h2><p>Submitting this form is an expression of interest, not a guarantee of approval or a paid booking. You remain responsible for your licensing, insurance, qualifications and the work you perform.</p></div>
        <form className="joinForm" onSubmit={submit}>
          <div className="formRow"><label>Full name<input name="fullName" required minLength={2} maxLength={100} autoComplete="name" /></label><label>Email address<input name="email" type="email" required maxLength={254} autoComplete="email" /></label></div>
          <label>Business name (if applicable)<input name="businessName" maxLength={120} autoComplete="organization" /></label>
          <div className="formRow"><label>Service category<select name="category" required defaultValue=""><option value="" disabled>Select a category</option><option>Business &amp; admin</option><option>Cleaning</option><option>Creative &amp; design</option><option>Dance instruction</option><option>Electrical</option><option>Fitness coaching</option><option>Home repairs</option><option>Marketing &amp; social media</option><option>Meditation &amp; mindfulness</option><option>Moving &amp; delivery</option><option>Music lessons</option><option>Personal coaching</option><option>Photography &amp; video</option><option>Plumbing</option><option>Technology &amp; digital</option><option>Tutoring &amp; education</option><option>Writing &amp; translation</option><option>Yard &amp; outdoor</option></select></label><label>Service area<input name="serviceArea" required maxLength={120} placeholder="City or neighbourhood" /></label></div>
          <label>Tell us about your services<textarea name="details" required minLength={20} maxLength={2000} rows={5} placeholder="What services do you offer? What experience or qualifications should customers know about?" /></label>
          <label className="consent"><input type="checkbox" name="consent" value="yes" required /> I agree that STONE & SIGNAL may use this information to review my application and contact me about joining the directory.</label>
          <label className="honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
          <button className="button primary" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Submit application"} <span>↗</span></button>
          {message ? <p className={status === "success" ? "formMessage success" : "formMessage error"} role="status">{message}</p> : null}
        </form>
      </section>
      <footer className="wrap footer"><a className="brand" href="/">STONE <span>&amp; SIGNAL</span></a><p>Local connections. Work that gets done.</p><small>© {new Date().getFullYear()} STONE & SIGNAL</small></footer>
    </main>
  );
}
