import { neon } from "@neondatabase/serverless";
import { NextRequest, NextResponse } from "next/server";
import { consumeSubmissionLimit, getRequestIp } from "@/lib/rate-limit";
export const runtime="nodejs";
export async function POST(request:NextRequest){
 if(Number(request.headers.get("content-length") ?? 0) > 16_000) return NextResponse.json({error:"The application is too large."},{status:413});
 let body:Record<string,unknown>;try{body=await request.json()}catch{return NextResponse.json({error:"Invalid submission."},{status:400})}
 const val=(k:string,n:number)=>typeof body[k]==="string"?(body[k] as string).trim().slice(0,n):"";
 const jobId=val("jobId",36),name=val("name",120),email=val("email",254).toLowerCase(),phone=val("phone",40),message=val("message",2000);
 if(typeof body.website==="string"&&body.website.trim())return NextResponse.json({ok:true});
 if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(jobId)||name.length<2||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||message.length<10||body.consent!=="yes")
 return NextResponse.json({error:"Please complete the required fields."},{status:400});
 const connection=process.env.DATABASE_URL;if(!connection)return NextResponse.json({error:"Applications are temporarily unavailable."},{status:503});
 try{
  const limit=await consumeSubmissionLimit("job-application",getRequestIp(request.headers),3);
  if(!limit.allowed)return NextResponse.json({error:"Too many applications. Please try again shortly."},{status:429});
  const sql=neon(connection);
  const rows=await sql`INSERT INTO public.job_applications(job_id,applicant_name,applicant_email,applicant_phone,message)
   SELECT id,${name},${email},${phone||null},${message} FROM public.job_listings WHERE id=${jobId}::uuid AND status='open'
   ON CONFLICT(job_id,applicant_email) DO NOTHING RETURNING id`;
  if(!rows.length)return NextResponse.json({error:"This job is closed or you have already applied."},{status:409});
  return NextResponse.json({ok:true},{status:201});
 }catch(e){console.error("Job application failed",e);return NextResponse.json({error:"We couldn't submit your application. Please try again."},{status:503})}
}