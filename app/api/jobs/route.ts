import { neon } from "@neondatabase/serverless";
import { NextRequest, NextResponse } from "next/server";
import { consumeSubmissionLimit, getRequestIp } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (Number(request.headers.get("content-length") ?? 0) > 16_000)
    return NextResponse.json({ error: "The posting is too large." }, { status: 413 });
  let body: Record<string, unknown>;
  try { body = await request.json(); }
  catch { return NextResponse.json({ error: "Please submit a valid posting." }, { status: 400 }); }
  if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ ok: true });
  const value = (key: string, max: number) => typeof body[key] === "string" ? (body[key] as string).trim().slice(0, max) : "";
  const title=value("title",120), description=value("description",3000), category=value("category",80);
  const location=value("location",120), scheduleType=value("scheduleType",10);
  const employerName=value("employerName",120), employerEmail=value("employerEmail",254).toLowerCase();
  const payUnit=value("payUnit",10), rawPay=value("payAmount",20), rawOpenings=value("openings",4);
  const startDate=value("startDate",10), endDate=value("endDate",10);
  const openings=Number(rawOpenings || 1), payAmount=rawPay ? Number(rawPay) : null;
  if (title.length<4 || description.length<20 || category.length<2 || location.length<2 ||
      !["daily","weekly"].includes(scheduleType) || employerName.length<2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(employerEmail) ||
      !["hour","shift","fixed"].includes(payUnit) || (payAmount !== null && (!Number.isFinite(payAmount) || payAmount<0 || payAmount>100000)) ||
      !Number.isInteger(openings) || openings<1 || openings>100 ||
      (startDate && !/^\d{4}-\d{2}-\d{2}$/.test(startDate)) ||
      (endDate && !/^\d{4}-\d{2}-\d{2}$/.test(endDate)) ||
      (startDate && endDate && endDate<startDate) || body.consent!=="yes")
    return NextResponse.json({ error: "Please check the required fields and try again." }, { status: 400 });
  const connectionString=process.env.DATABASE_URL;
  if (!connectionString) return NextResponse.json({ error: "Job posting is temporarily unavailable." }, { status: 503 });
  try {
    const rate=await consumeSubmissionLimit("job-posting",getRequestIp(request.headers),3);
    if (!rate.allowed) return NextResponse.json({error:"Too many postings. Please wait a minute and try again."},{status:429,headers:{"Retry-After":String(rate.retryAfterSeconds)}});
    const sql=neon(connectionString);
    await sql`
      INSERT INTO public.job_listings
      (title,description,category,location,schedule_type,start_date,end_date,pay_amount_cents,pay_unit,openings,employer_name,employer_email)
      VALUES (${title},${description},${category},${location},${scheduleType},${startDate||null},${endDate||null},
      ${payAmount===null?null:Math.round(payAmount*100)},${payUnit},${openings},${employerName},${employerEmail})
    `;
    return NextResponse.json({ok:true},{status:201});
  } catch(error) {
    console.error("Job posting could not be saved:",error);
    return NextResponse.json({error:"We couldn't save this job right now. Please try again later."},{status:503});
  }
}
