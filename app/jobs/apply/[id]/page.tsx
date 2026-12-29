"use client";

import { BrandLogo } from "../../../components/brand-logo";
import { FormEvent, use, useEffect, useState } from "react";

type Job = {
  id: string; title: string; description: string; category: string; location: string;
  schedule_type: "daily" | "weekly"; start_date: string | null; end_date: string | null;
  pay_amount_cents: number | null; pay_unit: "hour" | "shift" | "fixed";
  openings: number; employer_name: string;
};

export default function ApplyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: jobId } = use(params);
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [status, setStatus] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;
    fetch(`/api/jobs/${jobId}`, { cache: "no-store" })
      .then(async response => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "This job is unavailable.");
        return result.job as Job;
      })
      .then(value => { if (active) setJob(value); })
      .catch(error => { if (active) setLoadError(error instanceof Error ? error.message : "Unable to load this job."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [jobId]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    payload.jobId = jobId;
    try {
      const response = await fetch("/api/job-applications", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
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

  const pay = !job ? "" : job.pay_amount_cents === null
    ? "Pay discussed with employer"
    : `$${(job.pay_amount_cents / 100).toFixed(2)} ${job.pay_unit === "hour" ? "per hour" : job.pay_unit === "shift" ? "per shift" : "total"}`;
  const dateRange = !job ? "" : job.start_date
    ? `${job.start_date}${job.end_date ? ` – ${job.end_date}` : ""}`
    : "Flexible start";

  return (
    <main>
      <nav className="nav wrap"><BrandLogo /><div className="navlinks"><a href="/jobs">Browse jobs</a></div></nav>
      <section className="directoryHero"><div className="wrap"><div className="eyebrow muted">WORKER APPLICATION</div><h1>Take the next<br /><em>step forward.</em></h1><p>Review the opportunity and send your interest directly to the employer.</p></div></section>
      <section className="wrap joinContent">
        <div className="joinIntro">
          {loading ? <p>Loading verified job details…</p> : loadError ? <div className="emptyState"><h2>Job unavailable</h2><p>{loadError}</p><a className="button primary" href="/jobs">Back to jobs</a></div> : job ? <>
            <div className="eyebrow muted">{job.category} · {job.schedule_type === "daily" ? "DAILY SHIFT" : "WEEKLY WORK"}</div>
            <h2>{job.title}</h2>
            <p>{job.description}</p>
            <div className="jobDetails"><span>{job.location}</span><span>{job.openings} {job.openings === 1 ? "opening" : "openings"}</span></div>
            <p><strong>{pay}</strong></p>
            <p><strong>Employer:</strong> {job.employer_name}</p>
            <p><strong>Dates:</strong> {dateRange}</p>
            <p>Your application details will be shared with this employer for this job only.</p>
          </> : null}
        </div>
        {!loading && job && !loadError ? <form className="joinForm" onSubmit={submit}>
          <label>Full name<input name="name" required minLength={2} maxLength={120} /></label>
          <label>Email address<input name="email" type="email" required maxLength={254} /></label>
          <label>Phone (optional)<input name="phone" type="tel" maxLength={40} /></label>
          <label>Message<textarea name="message" required minLength={10} maxLength={2000} rows={5} placeholder="Tell the employer why you're interested and when you're available." /></label>
          <label className="consent"><input type="checkbox" name="consent" value="yes" required /> I agree to share this information with the employer for this job application.</label>
          <label className="honeypot" aria-hidden="true">Leave empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
          <button className="button primary" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Submit application"} ↗</button>
          {message ? <p role="status" className={status === "success" ? "formMessage success" : "formMessage error"}>{message}</p> : null}
        </form> : null}
      </section>
    </main>
  );
}
