"use client";
import { useMemo,useState } from "react";
import type { JobListing } from "@/lib/db";
export default function JobsBoard({jobs}:{jobs:JobListing[]}) {
 const [search,setSearch]=useState(""); const [schedule,setSchedule]=useState("all");
 const filtered=useMemo(()=>jobs.filter(job=>{
  const term=search.trim().toLowerCase();
  return (schedule==="all"||job.schedule_type===schedule)&&(!term||[job.title,job.description,job.category,job.location,job.employer_name].join(" ").toLowerCase().includes(term));
 }),[jobs,search,schedule]);
 const pay=(job:JobListing)=>job.pay_amount_cents===null?"Pay discussed with employer":`$${(job.pay_amount_cents/100).toFixed(2)} ${job.pay_unit==="hour"?"per hour":job.pay_unit==="shift"?"per shift":"total"}`;
 return <><div className="directoryTools"><label className="directorySearch"><span>Search jobs</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Try cleaning, labour, delivery or an area"/></label><label className="directoryCategory"><span>Schedule</span><select value={schedule} onChange={e=>setSchedule(e.target.value)}><option value="all">All schedules</option><option value="daily">Daily shifts</option><option value="weekly">Weekly work</option></select></label></div>
 <div className="directoryHeading"><div><div className="eyebrow muted">OPEN OPPORTUNITIES</div><h2>Local jobs</h2></div><span className="resultCount">{filtered.length} of {jobs.length} listings</span></div>
 {filtered.length?<div className="jobListingGrid">{filtered.map(job=><article className="listingCard jobCard" key={job.id}><div className="listingMeta"><span>{job.category}</span><span className="jobSchedule">{job.schedule_type==="daily"?"DAILY SHIFT":"WEEKLY"}</span></div><h3>{job.title}</h3><p>{job.description}</p><div className="jobDetails"><span>⌖ {job.location}</span><span>{job.openings} {job.openings===1?"opening":"openings"}</span></div><div className="listingBottom"><div><strong>{job.employer_name}</strong><small>{job.start_date?new Date(job.start_date+"T00:00:00").toLocaleDateString():"Flexible start"}</small></div><strong className="price">{pay(job)}</strong></div><a className="listingContact" href={`mailto:?subject=${encodeURIComponent("Application: "+job.title)}&body=${encodeURIComponent("I am interested in "+job.title+". Please share the next steps.")}`}>Contact employer <span>↗</span></a></article>)}</div>:<div className="emptyState"><div className="emptyIcon">✳</div><h3>{jobs.length?"No matching jobs found.":"The first local jobs are on the way."}</h3><p>{jobs.length?"Try another keyword or schedule filter.":"Employers can post the first opportunity for the community."}</p><a className="button primary" href="/jobs/post">Post a job <span>↗</span></a></div>}</>;
}
