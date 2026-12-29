import { neon } from "@neondatabase/serverless";
import Stripe from "stripe";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const JOB_ID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function POST(request: NextRequest) {
  const secret = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const databaseUrl = process.env.DATABASE_URL;

  if (!secret || !webhookSecret || !databaseUrl) {
    return NextResponse.json({ error: "Webhook is not configured." }, { status: 503 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing Stripe signature." }, { status: 400 });
  }

  const stripe = new Stripe(secret);
  let event: Stripe.Event;

  try {
    // Stripe signature verification must use the unmodified request body.
    const rawBody = await request.text();
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch {
    return NextResponse.json({ error: "Invalid webhook signature." }, { status: 400 });
  }

  if (
    event.type !== "checkout.session.completed" &&
    event.type !== "checkout.session.async_payment_succeeded"
  ) {
    return NextResponse.json({ received: true });
  }

  const session = event.data.object as Stripe.Checkout.Session;
  const jobId = session.metadata?.jobListingId;
  const employerEmail = session.metadata?.employerEmail?.trim().toLowerCase();

  // Ignore sessions that are not this product's successfully paid CAD $15 listing.
  // An unpaid completed session may later produce async_payment_succeeded.
  if (
    session.mode !== "payment" ||
    session.payment_status !== "paid" ||
    session.currency !== "cad" ||
    session.amount_total !== 1500 ||
    !jobId ||
    !JOB_ID_PATTERN.test(jobId) ||
    !employerEmail
  ) {
    return NextResponse.json({ received: true, ignored: true });
  }

  try {
    const sql = neon(databaseUrl);

    // Record the Stripe event and fulfill its matching listing in one atomic
    // PostgreSQL statement. A duplicate event cannot fulfill twice. If the
    // listing/session/email tuple is not found, no event is recorded and
    // Stripe receives a 500 so it can retry after the application is repaired.
    const result = await sql`
      WITH matching_listing AS (
        SELECT id
        FROM public.job_listings
        WHERE id = ${jobId}::uuid
          AND stripe_checkout_session_id = ${session.id}
          AND lower(employer_email) = ${employerEmail}
        FOR UPDATE
      ),
      recorded_event AS (
        INSERT INTO public.stripe_webhook_events (event_id, event_type)
        SELECT ${event.id}, ${event.type}
        WHERE EXISTS (SELECT 1 FROM matching_listing)
        ON CONFLICT (event_id) DO NOTHING
        RETURNING event_id
      ),
      updated_listing AS (
        UPDATE public.job_listings
        SET payment_status = 'paid',
            stripe_payment_intent_id = ${typeof session.payment_intent === "string" ? session.payment_intent : null},
            status = CASE WHEN status = 'paused' THEN 'open' ELSE status END,
            updated_at = now()
        WHERE id IN (SELECT id FROM matching_listing)
          AND EXISTS (SELECT 1 FROM recorded_event)
        RETURNING id
      )
      SELECT
        (SELECT count(*)::int FROM matching_listing) AS matched,
        (SELECT count(*)::int FROM recorded_event) AS recorded,
        (SELECT count(*)::int FROM updated_listing) AS updated
    `;

    if (Number(result[0]?.matched ?? 0) === 0) {
      console.error("Stripe webhook did not match a stored job listing.", {
        eventId: event.id,
        sessionId: session.id,
      });
      return NextResponse.json({ error: "Matching listing not found." }, { status: 500 });
    }

    return NextResponse.json({
      received: true,
      duplicate: Number(result[0]?.recorded ?? 0) === 0,
    });
  } catch (error) {
    console.error("Unable to fulfill paid Signal Services listing:", error);
    return NextResponse.json({ error: "Could not record payment." }, { status: 500 });
  }
}
