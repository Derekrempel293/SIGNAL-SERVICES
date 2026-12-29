# Stripe Checkout setup

The employer posting flow uses Stripe-hosted Checkout. The server creates CAD charges at $15.00 per listing. A signed webhook is responsible for marking drafts paid and opening the listings.

## Required configuration

In Vercel, set these environment variables for the production environment. `NEXT_PUBLIC_SITE_URL` must be the canonical HTTPS origin for the site; checkout return URLs are built from this value, never from the incoming request host.

- `NEXT_PUBLIC_SITE_URL`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`

Do not expose either value in browser code, public environment variables, GitHub commits, screenshots or chat.

## Webhook endpoint

Register this endpoint in Stripe:

```text
https://YOUR_DOMAIN/api/stripe/webhook
```

Subscribe to:

- `checkout.session.completed`
- `checkout.session.async_payment_succeeded`

Copy the endpoint's signing secret into the Vercel `STRIPE_WEBHOOK_SECRET` variable. Redeploy after changing environment variables.

## Test sequence

1. Use Stripe test mode and test keys first.
2. Submit one daily listing and confirm the checkout amount is CAD $15.00.
3. Submit a bundle and confirm the amount is CAD $15.00 multiplied by the number of listings.
4. Complete payment and confirm the webhook marks every listing for that checkout session as paid and open.
5. Cancel checkout and confirm no listing is published.
6. Replay a webhook event and confirm the operation remains idempotent.
7. Verify the employer dashboard shows only listings belonging to the signed-in email.

## Bundle database requirement

All listing rows in a bundle share one Stripe Checkout Session ID. The index on `job_listings.stripe_checkout_session_id` must therefore be non-unique. Apply `db/migrations/005_allow_bundle_checkout_sessions.sql` to the target Neon database before accepting multi-listing bundle payments.

## Not yet automated

Refunds and chargebacks are not automatically synchronized back to listing visibility. Define and test a manual operational process before accepting live payments.
