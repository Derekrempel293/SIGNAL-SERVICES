import { neon } from "@neondatabase/serverless";
import Stripe from "stripe";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
const PRICE_PER_LISTING_CENTS = 1500;
const MAX_WEBHOOK_BODY_BYTES = 1_000_000;

async function readWebhookPayload(request: NextRequest): Promise<string | null> {
  if (!request.body) return null;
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
    if (payload === null) return NextResponse.json({ error: "Webhook payload is too large or empty." }, { status: 413 });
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
      await sql`
        UPDATE public.job_listings
        SET payment_status = 'paid',
            stripe_payment_intent_id = ${typeof session.payment_intent === "string" ? session.payment_intent : null},
            status = CASE WHEN status = 'paused' THEN 'open' ELSE status END,
            updated_at = now()
        WHERE stripe_checkout_session_id = ${session.id}
          AND lower(employer_email) = lower(${email})
          AND payment_status = 'unpaid'
      `;
      // Verify in a separate statement so the count sees the committed update.
      // Duplicate webhook deliveries leave already-paid (including intentionally paused) listings unchanged.
      const verified = await sql`
        SELECT count(*)::int AS paid_count
        FROM public.job_listings
        WHERE stripe_checkout_session_id = ${session.id}
          AND lower(employer_email) = lower(${email})
          AND payment_status = 'paid'
      `;
      const paidCount = Number(verified[0]?.paid_count ?? 0);
      if (paidCount !== count) {
        console.error("Paid listing bundle fulfillment count mismatch", { expected: count, paid: paidCount });
        return NextResponse.json({ error: "Could not verify all paid listings." }, { status: 500 });
      }
    } catch (error) {
      console.error("Unable to record paid Signal Services listings:", error);
      return NextResponse.json({ error: "Could not record payment." }, { status: 500 });
    }
  }
  return NextResponse.json({ received: true });
}
