# Stripe Checkout setup

The employer posting flow uses Stripe-hosted Checkout. The server creates CAD charges at $15.00 per listing. A signed webhook is responsible for marking drafts paid and opening the listings.

## Required configuration

Vercel remains the current primary production host. Cloudflare's `staging` Worker is an isolated test target, not a production cutover.

For isolated staging, configure these GitHub Actions repository secrets:

- `STAGING_STRIPE_SECRET_KEY` — Stripe test-mode secret key beginning with `sk_test_`.
- `STAGING_STRIPE_WEBHOOK_SECRET` — signing secret from the staging test-mode webhook, beginning with `whsec_`.

The staging deployment also requires the isolated Neon and Cloudflare secrets documented in [Cloudflare staging](./CLOUDFLARE-STAGING.md). The workflow sets `NEXT_PUBLIC_SITE_URL` to the staging Worker URL. It does not use a `CLOUDFLARE_WORKER_URL` repository variable.

For production, configure `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, and the approved `NEXT_PUBLIC_SITE_URL` in the Vercel production environment. Do not add live Stripe keys to GitHub staging secrets. The production canonical hostname currently needs owner confirmation; see the launch checklist before changing production settings.

Do not expose either Stripe secret in browser code, public environment variables, GitHub commits, screenshots or chat.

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
