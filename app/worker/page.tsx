import type { Metadata } from "next";
import { neon } from "@neondatabase/serverless";
import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/auth/server";
import { isVerifiedNeonEmail } from "@/lib/auth/admin";
import SignOutButton from "@/app/account/sign-out-button";
export const metadata: Metadata = { robots: { index: false, follow: false } };

export const dynamic="force-dynamic";
type Row={id:string;job_title:string;employer_name:string;location:string;application_status:string;job_status:string;created_at:string};
export default async function WorkerPage(){
 const {data}=await auth.getSession();if(!data?.user)redirect("/auth/sign-in");
 let rows:Row[]=[];let failed=false;let verified=false;
 try{verified=await isVerifiedNeonEmail(data.user.email)}catch(e){console.error("Worker identity check failed",e);failed=true}
 if(verified&&!failed){try{const sql=neon(process.env.DATABASE_URL!);rows=await sql`SELECT a.id::text,j.title AS job_title,j.employer_name,j.location,a.status AS application_status,j.status AS job_status,a.created_at::text FROM public.job_applications a JOIN public.job_listings j ON j.id=a.job_id WHERE lower(a.applicant_email)=${data.user.email.toLowerCase()} AND j.payment_status='paid' ORDER BY a.created_at DESC LIMIT 100` as Row[]}
 catch(e){console.error("Worker dashboard failed",e);failed=true}}
 return <main><nav className="nav wrap"><a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><div className="navlinks"><Link href="/jobs">Browse jobs</Link><SignOutButton/></div></nav>
 <section className="directoryHero"><div className="wrap"><div className="eyebrow muted">WORKER WORKSPACE</div><h1>Your work<br/><em>journey.</em></h1><p>Applications submitted with {data.user.email}.</p></div></section>
 <section className="wrap adminContent"><div className="dashboardActions"><Link className="button primary" href="/jobs">Find more work ↗</Link><Link className="textlink" href="/account">Account</Link></div>
 {!verified&&!failed?<div className="emptyState"><h3>Verify your email to view your applications.</h3><p>Your application history is private and is shown only to the verified account using the applicant email address.</p></div>:failed?<div className="emptyState"><h3>Applications temporarily unavailable.</h3><p>Please try again later.</p></div>:rows.length?<div className="applicationCards">{rows.map(row=><article className="listingCard" key={row.id}><div className="listingMeta"><span>{row.employer_name}</span><span>{row.application_status}</span></div><h3>{row.job_title}</h3><div className="jobDetails"><span>{row.location}</span><span>Job: {row.job_status}</span><span>Applied {new Date(row.created_at).toLocaleDateString("en-CA")}</span></div></article>)}</div>:<div className="emptyState"><h3>Your next opportunity is out there.</h3><p>Applications you submit using this account email will appear here.</p><Link className="button primary" href="/jobs">Browse local jobs ↗</Link></div>}</section></main>;
}
