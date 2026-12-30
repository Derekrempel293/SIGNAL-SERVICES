import { neon } from "@neondatabase/serverless";
import Stripe from "stripe";
import { NextRequest, NextResponse } from "next/server";
import { consumeSubmissionLimit, getRequestIp } from "@/lib/rate-limit";
import { readLimitedJson } from "@/lib/read-limited-json";

export const runtime = "nodejs";

function isValidDate(value: string) {
  if (!value) return true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== request.nextUrl.origin) {
    return NextResponse.json({ error: "Request origin could not be verified." }, { status: 403 });
  }

  const parsed = await readLimitedJson(request, 16_000);
  if (!parsed.ok) {
    const tooLarge = parsed.reason === "too_large";
    return NextResponse.json(
      { error: tooLarge ? "The posting is too large." : "Please submit a valid posting." },
      { status: tooLarge ? 413 : 400 },
    );
  }
  if (!parsed.value || typeof parsed.value !== "object" || Array.isArray(parsed.value))
    return NextResponse.json({ error: "Please submit a valid posting." }, { status: 400 });

  const body = parsed.value as Record<string, unknown>;
  if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ ok: true });

  const connectionString = process.env.DATABASE_URL;
  const stripeSecret = process.env.STRIPE_SECRET_KEY;
  if (!connectionString || !stripeSecret)
    return NextResponse.json({ error: "Online checkout is being configured. Please try again later." }, { status: 503 });

  const value = (key: string, max: number) => typeof body[key] === "string" ? (body[key] as string).trim().slice(0, max) : "";
  const title = value("title", 120);
  const description = value("description", 3000);
  const category = value("category", 80);
  const location = value("location", 120);
  const scheduleType = value("scheduleType", 10);
  const employerName = value("employerName", 120);
  const employerEmail = value("employerEmail", 254).toLowerCase();
  const payUnit = value("payUnit", 10);
  const rawPay = value("payAmount", 20);
  const rawOpenings = value("openings", 4);
  const startDate = value("startDate", 10);
  const endDate = value("endDate", 10);
  const openings = Number(rawOpenings || 1);
  const payAmount = rawPay ? Number(rawPay) : null;

  if (title.length < 4 || description.length < 20 || category.length < 2 || location.length < 2 ||
      !["daily", "weekly"].includes(scheduleType) || employerName.length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(employerEmail) ||
      !["hour", "shift", "fixed"].includes(payUnit) ||
      (payAmount !== null && (!Number.isFinite(payAmount) || payAmount < 0 || payAmount > 100000)) ||
      !Number.isInteger(openings) || openings < 1 || openings > 100 ||
      !isValidDate(startDate) || !isValidDate(endDate) ||
      (startDate && endDate && endDate < startDate) || body.consent !== "yes")
    return NextResponse.json({ error: "Please check the required fields and try again." }, { status: 400 });

  let jobId: string | undefined;
  try {
    const rate = await consumeSubmissionLimit("job-posting", getRequestIp(request.headers), 3);
    if (!rate.allowed)
      return NextResponse.json(
        { error: "Too many postings. Please wait a minute and try again." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } },
      );

    const sql = neon(connectionString);
    const inserted = await sql`
      INSERT INTO public.job_listings
        (title, description, category, location, schedule_type, start_date, end_date,
         pay_amount_cents, pay_unit, openings, employer_name, employer_email, status, payment_status)
      VALUES
        (${title}, ${description}, ${category}, ${location}, ${scheduleType},
         ${startDate || null}, ${endDate || null},
         ${payAmount === null ? null : Math.round(payAmount * 100)},
         ${payUnit}, ${openings}, ${employerName}, ${employerEmail}, 'paused', 'unpaid')
      RETURNING id::text AS id
    `;
    jobId = String(inserted[0].id);

    const stripe = new Stripe(stripeSecret);
    const origin = new URL(request.url).origin;
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      currency: "cad",
      line_items: [{
        quantity: 1,
        price_data: {
          currency: "cad",
          unit_amount: 1500,
          product_data: {
            name: "STONE & SIGNAL — Job Listing",
            description: "One employer job listing. CAD $15.00.",
          },
        },
      }],
      customer_email: employerEmail,
      client_reference_id: jobId,
      metadata: { jobListingId: jobId, employerEmail },
      success_url: `${origin}/jobs/post/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/jobs/post?payment=cancelled`,
    });
    await sql`UPDATE public.job_listings SET stripe_checkout_session_id = ${session.id} WHERE id = ${jobId}::uuid`;
    return NextResponse.json({ url: session.url }, { status: 200 });
  } catch (error) {
    if (jobId) {
      try {
        await neon(connectionString)`DELETE FROM public.job_listings WHERE id = ${jobId}::uuid AND payment_status = 'unpaid'`;
      } catch (cleanupError) {
        console.error("Unpaid draft cleanup failed:", cleanupError);
      }
    }
    console.error("Stripe job checkout could not be created:", error);
    return NextResponse.json(
      { error: "We couldn't start secure checkout. No payment was taken. Please try again." },
      { status: 503 },
    );
  }
}
