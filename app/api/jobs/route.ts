import { neon } from "@neondatabase/serverless";
import Stripe from "stripe";
import { NextRequest, NextResponse } from "next/server";
import { consumeSubmissionLimit, getRequestIp } from "@/lib/rate-limit";

export const runtime = "nodejs";
const PRICE_PER_LISTING_CENTS = 1500;
const MAX_REQUEST_BYTES = 16_000;

async function readRequestBody(request: NextRequest): Promise<string | null> {
  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > MAX_REQUEST_BYTES) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const body = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(body);
}

function isValidDateOnly(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export async function POST(request: NextRequest) {
  const connectionString = process.env.DATABASE_URL;
  const stripeSecret = process.env.STRIPE_SECRET_KEY;
  const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!connectionString || !stripeSecret || !configuredSiteUrl)
    return NextResponse.json({ error: "Online checkout is being configured. Please try again later." }, { status: 503 });

  let checkoutOrigin: string;
  try {
    const siteUrl = new URL(configuredSiteUrl);
    if (!["http:", "https:"].includes(siteUrl.protocol) ||
        (process.env.NODE_ENV === "production" && siteUrl.protocol !== "https:") ||
        siteUrl.username || siteUrl.password) {
      throw new Error("Invalid canonical site URL.");
    }
    checkoutOrigin = siteUrl.origin;
  } catch {
    return NextResponse.json({ error: "Online checkout is being configured. Please try again later." }, { status: 503 });
  }
  let body: Record<string, unknown>;
  try {
    const rawBody = await readRequestBody(request);
    if (rawBody === null)
      return NextResponse.json({ error: "The posting is too large." }, { status: 413 });
    body = JSON.parse(rawBody) as Record<string, unknown>;
    if (!body || typeof body !== "object" || Array.isArray(body))
      throw new Error("Invalid posting body.");
  } catch {
    return NextResponse.json({ error: "Please submit a valid posting." }, { status: 400 });
  }
  if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ ok: true });
  const value = (key: string, max: number) => typeof body[key] === "string" ? (body[key] as string).trim().slice(0, max) : "";
  const title=value("title",120), description=value("description",3000), category=value("category",80);
  const location=value("location",120), scheduleType=value("scheduleType",10);
  const employerName=value("employerName",120), employerEmail=value("employerEmail",254).toLowerCase();
  const payUnit=value("payUnit",10), rawPay=value("payAmount",20), rawOpenings=value("openings",4);
  const rawCount=value("postingCount",4), startDate=value("startDate",10), endDate=value("endDate",10);
  const openings=Number(rawOpenings || 1), postingCount=Number(rawCount || 1), payAmount=rawPay ? Number(rawPay) : null;
  if (title.length<4 || description.length<20 || category.length<2 || location.length<2 ||
      !["daily","weekly"].includes(scheduleType) || employerName.length<2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(employerEmail) ||
      !["hour","shift","fixed"].includes(payUnit) || (payAmount !== null && (!Number.isFinite(payAmount) || payAmount<0 || payAmount>100000)) ||
      !Number.isInteger(openings) || openings<1 || openings>100 ||
      !Number.isInteger(postingCount) || postingCount<1 || postingCount>100 ||
      (scheduleType === "weekly" && postingCount !== 1) ||
      (startDate && !isValidDateOnly(startDate)) ||
      (endDate && !isValidDateOnly(endDate)) ||
      (startDate && endDate && endDate<startDate) || body.consent!=="yes")
    return NextResponse.json({ error: "Please check the required fields. Weekly opportunities use one listing; daily shifts can use 1–100 listings." }, { status: 400 });

  const draftIds: string[] = [];
  let checkoutSessionId: string | null = null;
  try {
    const rate=await consumeSubmissionLimit("job-posting",getRequestIp(request.headers),3);
    if (!rate.allowed) return NextResponse.json({error:"Too many postings. Please wait a minute and try again."},{status:429,headers:{"Retry-After":String(rate.retryAfterSeconds)}});
    const sql=neon(connectionString);
    const inserted = await sql`
      INSERT INTO public.job_listings
      (title,description,category,location,schedule_type,start_date,end_date,pay_amount_cents,pay_unit,openings,employer_name,employer_email,status,payment_status)
      SELECT ${title},${description},${category},${location},${scheduleType},${startDate||null},${endDate||null},
      ${payAmount===null?null:Math.round(payAmount*100)},${payUnit},${openings},${employerName},${employerEmail},'paused','unpaid'
      FROM generate_series(1, ${postingCount})
      RETURNING id::text AS id
    `;
    draftIds.push(...inserted.map(row=>String(row.id)));
    if (draftIds.length !== postingCount) throw new Error("Could not prepare all listing drafts.");
    const stripe = new Stripe(stripeSecret);
    const origin = checkoutOrigin;
    const totalCents = PRICE_PER_LISTING_CENTS * postingCount;
    const session = await stripe.checkout.sessions.create({
      mode: "payment", currency: "cad",
      line_items: [{ quantity: postingCount, price_data: {
        currency: "cad", unit_amount: PRICE_PER_LISTING_CENTS,
        product_data: { name: `STONE & SIGNAL — ${postingCount === 1 ? "Job Listing" : "Job Listing Bundle"}`,
          description: `${postingCount} listing${postingCount === 1 ? "" : "s"} at $15.00 CAD each.` },
      }}],
      customer_email: employerEmail,
      client_reference_id: draftIds[0],
      metadata: { postingCount: String(postingCount), employerEmail, totalCents: String(totalCents) },
      success_url: `${origin}/jobs/post/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/jobs/post?payment=cancelled`,
    });
    checkoutSessionId = session.id;
    if (!session.url) throw new Error("Stripe did not return a hosted checkout URL.");
    await sql`UPDATE public.job_listings SET stripe_checkout_session_id = ${session.id} WHERE id = ANY(${draftIds}::uuid[])`;
    return NextResponse.json({ url: session.url }, { status: 200 });
  } catch(error) {
    // If Stripe created a payable session but saving its ID failed, expire it
    // before deleting drafts. If it cannot be expired (for example, because
    // payment completed concurrently), retain the drafts so the webhook can
    // still reconcile and fulfill a successful payment.
    let safeToDeleteDrafts = checkoutSessionId === null;
    if (checkoutSessionId) {
      try {
        await new Stripe(stripeSecret).checkout.sessions.expire(checkoutSessionId);
        safeToDeleteDrafts = true;
      } catch (expireError) {
        console.error("Could not expire orphaned Stripe checkout; retaining unpaid drafts for webhook reconciliation:", expireError);
      }
    }
    if (safeToDeleteDrafts && draftIds.length) {
      try { await neon(connectionString)`DELETE FROM public.job_listings WHERE id = ANY(${draftIds}::uuid[]) AND payment_status = 'unpaid'`; }
      catch (cleanupError) { console.error("Unpaid job draft cleanup failed:", cleanupError); }
    }
    console.error("Stripe job checkout could not be created:",error);
    return NextResponse.json({error:"We couldn't start secure checkout. Please retry or contact support if you completed payment."},{status:503});
  }
}
