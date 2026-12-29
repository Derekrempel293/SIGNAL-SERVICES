import { neon } from "@neondatabase/serverless";
import Stripe from "stripe";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
const PRICE_PER_LISTING_CENTS = 1500;
const MAX_WEBHOOK_BODY_BYTES = 1_000_000;

async function readWebhookPayload(request: NextRequest): Promise<string | null> {
  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > MAX_WEBHOOK_BODY_BYTES) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(bytes);
}

export async function POST(request: NextRequest) {
  const secret = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const databaseUrl = process.env.DATABASE_URL;
  if (!secret || !webhookSecret || !databaseUrl)
    return NextResponse.json({ error: "Webhook is not configured." }, { status: 503 });
  const signature = request.headers.get("stripe-signature");
  if (!signature) return NextResponse.json({ error: "Missing Stripe signature." }, { status: 400 });
  const stripe = new Stripe(secret);
  let event: Stripe.Event;
  try {
    const payload = await readWebhookPayload(request);
    if (payload === null) return NextResponse.json({ error: "Webhook payload is too large." }, { status: 413 });
    event = stripe.webhooks.constructEvent(payload, signature, webhookSecret);
  }
  catch (error) {
    console.error("Stripe webhook signature verification failed:", error);
    return NextResponse.json({ error: "Invalid webhook signature." }, { status: 400 });
  }
  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const session = event.data.object as Stripe.Checkout.Session;
    const count = Number(session.metadata?.postingCount);
    const email = String(session.metadata?.employerEmail || "");
    if (session.mode !== "payment" || session.payment_status !== "paid" || session.currency !== "cad" ||
        !Number.isInteger(count) || count < 1 || count > 100 ||
        session.amount_total !== PRICE_PER_LISTING_CENTS * count || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ received: true, ignored: true });
    }
    try {
      const sql = neon(databaseUrl);
      // Lock the complete bundle, record the Stripe event, and fulfill every
      // matching unpaid listing in one atomic statement. Duplicate event IDs
      // cannot fulfill twice; mismatched bundles are not recorded so Stripe
      // can retry after the underlying data is repaired.
      const result = await sql`
        WITH matching_listings AS (
          SELECT id
          FROM public.job_listings
          WHERE stripe_checkout_session_id = ${session.id}
            AND lower(employer_email) = lower(${email})
          FOR UPDATE
        ),
        paid_before AS (
          SELECT count(*)::int AS paid_count
          FROM public.job_listings
          WHERE stripe_checkout_session_id = ${session.id}
            AND lower(employer_email) = lower(${email})
            AND payment_status = 'paid'
        ),
        recorded_event AS (
          INSERT INTO public.stripe_webhook_events (event_id, event_type)
          SELECT ${event.id}, ${event.type}
          WHERE (SELECT count(*) FROM matching_listings) = ${count}
          ON CONFLICT (event_id) DO NOTHING
          RETURNING event_id
        ),
        updated_listings AS (
          UPDATE public.job_listings
          SET payment_status = 'paid',
              stripe_payment_intent_id = ${typeof session.payment_intent === "string" ? session.payment_intent : null},
              status = CASE WHEN status = 'paused' THEN 'open' ELSE status END,
              updated_at = now()
          WHERE id IN (SELECT id FROM matching_listings)
            AND payment_status = 'unpaid'
            AND EXISTS (SELECT 1 FROM recorded_event)
          RETURNING id
        )
        SELECT
          (SELECT count(*)::int FROM matching_listings) AS matched_count,
          (SELECT count(*)::int FROM recorded_event) AS recorded_count,
          (SELECT count(*)::int FROM updated_listings) AS updated_count,
          (SELECT paid_count FROM paid_before) AS paid_before_count
      `;
      const matchedCount = Number(result[0]?.matched_count ?? 0);
      const recordedCount = Number(result[0]?.recorded_count ?? 0);
      const fulfilledCount = Number(result[0]?.paid_before_count ?? 0) +
        Number(result[0]?.updated_count ?? 0);
      if (matchedCount !== count || fulfilledCount !== count) {
        console.error("Paid listing bundle fulfillment mismatch", {
          expected: count,
          matched: matchedCount,
          fulfilled: fulfilledCount,
          eventId: event.id,
        });
        return NextResponse.json({ error: "Could not verify all paid listings." }, { status: 500 });
      }
      return NextResponse.json({ received: true, duplicate: recordedCount === 0 });
    } catch (error) {
      console.error("Unable to record paid Signal Services listings:", error);
      return NextResponse.json({ error: "Could not record payment." }, { status: 500 });
    }
  }
  return NextResponse.json({ received: true });
}
