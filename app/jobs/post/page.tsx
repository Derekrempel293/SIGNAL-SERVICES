"use client";
import { FormEvent, useState } from "react";

export default function PostJobPage() {
 const [status,setStatus]=useState<"idle"|"sending"|"success"|"error">("idle");
 const [message,setMessage]=useState("");
 async function submit(event:FormEvent<HTMLFormElement>) {
  event.preventDefault(); setStatus("sending"); setMessage("");
  const form=event.currentTarget; const payload=Object.fromEntries(new FormData(form).entries());
  try {
   const response=await fetch("/api/jobs",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
   const result=await response.json(); if(!response.ok) throw new Error(result.error||"Unable to post this job.");
   setStatus("success"); setMessage("Your job is now listed. Applicants can contact you using the email you provided."); form.reset();
  } catch(error) { setStatus("error"); setMessage(error instanceof Error?error.message:"Please try again later."); }
 }
 return <main><nav className="nav wrap"><a className="brand brandLockup" href="/"><img src="/signal-services-mark.svg" alt=""/><span className="brandWords">SIGNAL <b>SERVICES</b></span></a><div className="navlinks"><a href="/jobs">Browse jobs</a><a href="/services">Services</a><a href="/account">Account</a></div></nav>
 <section className="directoryHero"><div className="wrap"><div className="eyebrow muted">EMPLOYER TOOLS</div><h1>Post a local job.<br/><em>Find your people.</em></h1><p>Share a daily shift or a weekly opportunity with workers in your community.</p></div></section>
 <section className="wrap joinContent"><div className="joinIntro"><div className="eyebrow muted">NEW JOB LISTING</div><h2>Put good work <em>in motion.</em></h2><p>Be clear about the work, location, schedule and pay. Employers are responsible for lawful wages, workplace safety and all applicable employment obligations.</p><p className="jobBetaNote">Marketplace beta: job posting is currently free while payment processing is being prepared. No posting fee is charged by this form.</p></div>
 <form className="joinForm" onSubmit={submit}>
 <label>Job title<input name="title" required minLength={4} maxLength={120} placeholder="e.g. Weekend warehouse helper"/></label>
 <div className="formRow"><label>Job category<select name="category" required defaultValue=""><option value="" disabled>Choose a category</option><option>General labour</option><option>Cleaning</option><option>Moving & delivery</option><option>Yard & snow removal</option><option>Construction</option><option>Retail & customer service</option><option>Food service</option><option>Administrative</option><option>Other</option></select></label><label>Work location<input name="location" required maxLength={120} placeholder="Winnipeg neighbourhood or area"/></label></div>
 <label>Job description<textarea name="description" required minLength={20} maxLength={3000} rows={5} placeholder="Describe duties, requirements, tools, experience and anything applicants should know."/></label>
 <div className="formRow"><label>Schedule<select name="scheduleType" defaultValue="daily"><option value="daily">Daily / individual shifts</option><option value="weekly">Weekly / ongoing</option></select></label><label>Number of openings<input name="openings" type="number" min="1" max="100" defaultValue="1" required/></label></div>
 <div className="formRow"><label>Pay amount (CAD)<input name="payAmount" type="number" min="0" max="100000" step="0.01" placeholder="e.g. 20"/></label><label>Pay basis<select name="payUnit" defaultValue="hour"><option value="hour">Per hour</option><option value="shift">Per shift</option><option value="fixed">Fixed total</option></select></label></div>
 <div className="formRow"><label>Start date (optional)<input name="startDate" type="date"/></label><label>End date (optional)<input name="endDate" type="date"/></label></div>
 <div className="formRow"><label>Employer / business name<input name="employerName" required minLength={2} maxLength={120}/></label><label>Contact email<input name="employerEmail" type="email" required maxLength={254}/></label></div>
 <label className="consent"><input type="checkbox" name="consent" value="yes" required/> I confirm I am authorized to post this opportunity and that the details are accurate. I understand I am responsible for wages and employment-law compliance.</label>
 <label className="honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off"/></label>
 <button className="button primary" type="submit" disabled={status==="sending"}>{status==="sending"?"Publishing…":"Publish job listing"} <span>↗</span></button>
 {message?<p className={status==="success"?"formMessage success":"formMessage error"} role="status">{message}</p>:null}
 </form></section><footer className="wrap footer"><a className="brand" href="/">SIGNAL<span> SERVICES</span></a><p>Local connections. Work that gets done.</p></footer></main>;
}
