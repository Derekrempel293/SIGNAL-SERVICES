"use client";

import { FormEvent, useState } from "react";

type Job = {
  id: string;
  title: string;
  employer_name: string;
  location: string;
  schedule_type: "daily" | "weekly";
  pay_amount_cents: number | null;
  pay_unit: string;
};

function payLabel(job: Job) {
  if (job.pay_amount_cents === null) return "Pay discussed with employer";
  const amount = `$${(job.pay_amount_cents / 100).toFixed(2)}`;
  return job.pay_unit === "hour" ? `${amount} per hour` : job.pay_unit === "shift" ? `${amount} per shift` : `${amount} total`;
}

export default function JobApplicationForm({ job }: { job: Job }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    payload.jobId = job.id;
    try {
      const response = await fetch("/api/job-applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to apply.");
      setStatus("success");
      setMessage("Application received. The employer can now review your details.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Please try again.");
    }
  }

  return <main>
    <nav className="nav wrap">
      <a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home">
        <img src="/signal-services-mark.svg" alt="" width="44" height="44"/>
        <span className="brandWords">STONE <b>&amp; SIGNAL</b></span>
      </a>
      <div className="navlinks"><a href="/jobs">Browse jobs</a><a href="/account">Account</a></div>
    </nav>
    <section className="directoryHero">
      <div className="wrap">
        <div className="eyebrow muted">WORKER APPLICATION · WINNIPEG</div>
        <h1>Apply for<br/><em>{job.title}</em></h1>
        <p>{job.employer_name} · {job.location} · {job.schedule_type === "daily" ? "Daily shift" : "Weekly opportunity"} · {payLabel(job)}</p>
      </div>
    </section>
    <section className="wrap joinContent">
      <div className="joinIntro">
        <h2>Your next opportunity<br/><em>starts here.</em></h2>
        <p>Share accurate contact information and a short note about your experience or availability.</p>
        <p>Your application details will be shared with <strong>{job.employer_name}</strong> for this job only.</p>
        <a className="textlink" href="/jobs">← Back to job listings</a>
      </div>
      <form className="joinForm" onSubmit={submit} aria-label="Job application form">
        <label>Full name<input name="name" required minLength={2} maxLength={120} autoComplete="name"/></label>
        <label>Email address<input name="email" type="email" required maxLength={254} autoComplete="email"/></label>
        <label>Phone (optional)<input name="phone" type="tel" maxLength={40} autoComplete="tel"/></label>
        <label>Message<textarea name="message" required minLength={10} maxLength={2000} rows={5} placeholder="Tell the employer why you're interested and when you're available."/></label>
        <label className="consent"><input type="checkbox" name="consent" value="yes" required/> I agree to share this information with the employer for this job application.</label>
        <label className="honeypot" aria-hidden="true">Leave empty<input name="website" tabIndex={-1} autoComplete="off"/></label>
        <button className="button primary" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Submit application"} ↗</button>
        {message ? <p role="status" className={status === "success" ? "formMessage success" : "formMessage error"}>{message}</p> : null}
      </form>
    </section>
    <footer className="wrap footer">
      <a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home">
        <img src="/signal-services-mark.svg" alt="" width="44" height="44"/>
        <span className="brandWords">STONE <b>&amp; SIGNAL</b></span>
      </a>
      <p>Local connections. Work that gets done.</p>
    </footer>
  </main>;
}
