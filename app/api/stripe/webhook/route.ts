import { neon } from "@neondatabase/serverless";
import Stripe from "stripe";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
const PRICE_PER_LISTING_CENTS = 1500;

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
  try { event = stripe.webhooks.constructEvent(await request.text(), signature, webhookSecret); }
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
