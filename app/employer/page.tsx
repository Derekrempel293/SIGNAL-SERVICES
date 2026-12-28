import type { Metadata } from "next";
import { neon } from "@neondatabase/serverless";
import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/auth/server";
import { isVerifiedNeonEmail } from "@/lib/auth/admin";
import SignOutButton from "@/app/account/sign-out-button";
import JobStatusControl from "./job-status-control";
import ApplicationStatusControl from "./application-status-control";
export const metadata: Metadata = { robots: { index: false, follow: false } };

export const dynamic="force-dynamic";
type Job= {id:string;title:string;status:string;created_at:string;location:string;application_count:number};
type Application={id:string;job_title:string;applicant_name:string;applicant_email:string;applicant_phone:string|null;message:string;status:string;created_at:string};
export default async function EmployerPage(){
 const {data}=await auth.getSession();if(!data?.user)redirect("/auth/sign-in");
 const email=data.user.email.toLowerCase();let jobs:Job[]=[];let applications:Application[]=[];let failed=false;let verified=false;
 try{verified=await isVerifiedNeonEmail(data.user.email)}catch(e){console.error("Employer identity check failed",e);failed=true}
 if(verified&&!failed){
  try{const sql=neon(process.env.DATABASE_URL!);
  [jobs,applications]=await Promise.all([
   sql`SELECT j.id::text,j.title,j.status,j.created_at::text,j.location,COUNT(a.id)::int AS application_count FROM public.job_listings j LEFT JOIN public.job_applications a ON a.job_id=j.id WHERE lower(j.employer_email)=${email} AND j.payment_status='paid' GROUP BY j.id ORDER BY j.created_at DESC`,
   sql`SELECT a.id::text,j.title AS job_title,a.applicant_name,a.applicant_email,a.applicant_phone,a.message,a.status,a.created_at::text FROM public.job_applications a JOIN public.job_listings j ON j.id=a.job_id WHERE lower(j.employer_email)=${email} AND j.payment_status='paid' ORDER BY a.created_at DESC LIMIT 100`
  ]) as [Job[],Application[]];
  }catch(e){console.error("Employer dashboard failed",e);failed=true}
 }
 return <main className="employerWorkspace"><nav className="nav wrap"><a className="brand brandLockup" href="/" aria-label="STONE & SIGNAL home"><img src="/signal-services-mark.svg" alt="" width="44" height="44"/><span className="brandWords">STONE <b>&amp; SIGNAL</b></span></a><div className="navlinks"><Link href="/jobs">Browse jobs</Link><SignOutButton/></div></nav>
 <section className="directoryHero"><div className="wrap"><div className="eyebrow muted">EMPLOYER WORKSPACE</div><h1>Your hiring<br/><em>dashboard.</em></h1><p>Signed in as {data.user.email}. Jobs posted with this email appear here.</p></div></section>
 <section className="wrap adminContent"><div className="dashboardActions"><Link className="button primary" href="/jobs/post">Post another job ↗</Link><Link className="textlink" href="/account">Account</Link></div>
 {!verified&&!failed?<div className="emptyState"><h3>Verify your email to access employer information.</h3><p>Applicant contact details and application messages are available only to the verified account that owns the paid listing.</p></div>:failed?<div className="emptyState"><h3>Dashboard temporarily unavailable.</h3><p>Please try again later.</p></div>:<>
 <div className="adminSectionHead"><h2>Your job listings</h2><span>{jobs.length} total</span></div>
 {jobs.length?<div className="adminTableWrap"><table className="adminTable"><thead><tr><th>Job</th><th>Location</th><th>Status</th><th>Applications</th><th>Posted</th></tr></thead><tbody>{jobs.map(j=><tr key={j.id}><td><strong>{j.title}</strong></td><td>{j.location}</td><td><JobStatusControl id={j.id} status={j.status}/></td><td>{j.application_count}</td><td>{new Date(j.created_at).toLocaleDateString("en-CA")}</td></tr>)}</tbody></table></div>:<div className="emptyState"><h3>No jobs posted under this email yet.</h3><p>Use the same email address when posting a job and signing in.</p><Link className="button primary" href="/jobs/post">Post your first job ↗</Link></div>}
 <div className="adminSectionHead"><h2>Applications received</h2><span>{applications.length} recent</span></div>
 {applications.length?<div className="applicationCards">{applications.map(a=><article className="listingCard" key={a.id}><div className="listingMeta"><span>{a.job_title}</span><ApplicationStatusControl id={a.id} status={a.status}/></div><h3>{a.applicant_name}</h3><p>{a.message}</p><div className="jobDetails"><a href={`mailto:${a.applicant_email}`}>{a.applicant_email}</a>{a.applicant_phone?<span>{a.applicant_phone}</span>:null}</div><small>{new Date(a.created_at).toLocaleString("en-CA")}</small></article>)}</div>:<p className="requestNotice">Applications will appear here when workers apply.</p>}
 </>}</section></main>;
}
