import { neon } from "@neondatabase/serverless";
import Stripe from "stripe";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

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
    const rawBody = await request.text();
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (error) {
    console.error("Stripe webhook signature verification failed:", error);
    return NextResponse.json({ error: "Invalid webhook signature." }, { status: 400 });
  }

  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const session = event.data.object as Stripe.Checkout.Session;
    const jobId = session.metadata?.jobListingId;
    if (session.mode !== "payment" || session.payment_status !== "paid" ||
        session.currency !== "cad" || session.amount_total !== 1500 || !jobId) {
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
        WHERE id = ${jobId}::uuid
          AND stripe_checkout_session_id = ${session.id}
          AND lower(employer_email) = lower(${String(session.metadata?.employerEmail || "")})
          AND payment_status = 'unpaid'
      `;
    } catch (error) {
      console.error("Unable to fulfill paid Signal Services listing:", error);
      return NextResponse.json({ error: "Could not record payment." }, { status: 500 });
    }
  }
  return NextResponse.json({ received: true });
}
