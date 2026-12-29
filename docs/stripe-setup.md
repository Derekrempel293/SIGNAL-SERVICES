# Stripe Checkout setup

The employer posting flow uses Stripe-hosted Checkout. The server creates CAD charges at $15.00 per listing. A signed webhook is responsible for marking drafts paid and opening the listings.

## Required configuration

For the planned Cloudflare standby deployment (Vercel remains the current primary production host), configure `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` as GitHub Actions repository secrets. The deployment workflow must bind them as Worker runtime secrets. Set `NEXT_PUBLIC_SITE_URL` from the canonical HTTPS origin (the workflow currently reads `CLOUDFLARE_WORKER_URL` as a repository variable). `NEXT_PUBLIC_SITE_URL` must be the canonical HTTPS origin for the site; checkout return URLs are built from this value, never from the incoming request host.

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

For isolated staging, create a Stripe **test-mode** webhook endpoint at `https://stone-and-signal-staging.derekrempel293.workers.dev/api/stripe/webhook` and subscribe to both events above. Store its signing secret in the GitHub Actions `STAGING_STRIPE_WEBHOOK_SECRET` secret, and use a test-mode `sk_test_` key in `STAGING_STRIPE_SECRET_KEY`. For the Cloudflare standby Worker, use separate test-mode credentials until the standby review is approved. Do not configure live Stripe credentials or add a second live webhook destination until duplicate-event handling and the traffic-switch plan have been reviewed. Redeploy the relevant Worker after changing credentials.

## Test sequence

1. Use Stripe test mode and test keys first.
2. Submit one daily listing and confirm the checkout amount is CAD $15.00.
3. Submit a bundle and confirm the amount is CAD $15.00 multiplied by the number of listings.
4. Complete payment and confirm the webhook marks every listing for that checkout session as paid and open.
5. Cancel checkout and confirm no listing is published.
6. Replay a webhook event and confirm the operation remains idempotent.
7. Verify the employer dashboard shows only listings belonging to the signed-in email.

## Database requirements

All listing rows in a bundle share one Stripe Checkout Session ID. The index on `job_listings.stripe_checkout_session_id` must therefore be non-unique; apply `db/migrations/007_allow_bundle_checkout_sessions.sql` before accepting multi-listing bundle payments. Apply `db/migrations/006_stripe_webhook_events.sql` before enabling the updated webhook, which records Stripe event IDs atomically with fulfillment to prevent duplicate processing. Migration `005_job_marketplace_indexes.sql` adds supporting marketplace query indexes.

## Not yet automated

Refunds and chargebacks are not automatically synchronized back to listing visibility. Define and test a manual operational process before accepting live payments.
