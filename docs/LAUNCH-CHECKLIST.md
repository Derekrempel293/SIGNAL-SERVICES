# STONE & SIGNAL — launch checklist

## Current application state

- The five-division Next.js website and Winnipeg jobs marketplace are in the GitHub repository.
- The latest main-branch build passed the automated GitHub Actions build check.
- The production Neon project contains the marketplace, application, rate-limit and Neon Auth tables.
- Neon Auth requires email verification and uses OTP verification.
- The production Neon Auth allowlist includes both `https://stone-and-signal.vercel.app` and `https://stone-and-signal.derekrempel293.workers.dev`.
- A sensitive `NEON_AUTH_COOKIE_SECRET` has been created in Vercel for production, preview and development. It is not stored in this repository.
- Stripe credentials are not currently present in the Vercel project. Job-post checkout therefore remains unavailable until the Stripe keys and webhook are configured.
- The new `db/migrations/005_job_marketplace_indexes.sql` was syntax-tested on a temporary Neon branch and discarded. It has not been applied to the production branch.
- The Cloudflare Worker has previously deployed successfully, but its current Worker settings show no runtime secrets. Do not treat its database, authentication or Stripe flows as production-ready until the required runtime bindings/secrets are configured and tested.

## Vercel environment variables

Set these in the Vercel project for the environments that will be used:

| Variable | Purpose | Status |
| --- | --- | --- |
| `DATABASE_URL` | Neon Postgres connection | Present through Neon integration |
| `NEON_AUTH_BASE_URL` | Production Neon Auth endpoint | Present through Neon integration |
| `NEON_AUTH_COOKIE_SECRET` | Signs/encrypts the app's auth cookie state | Added as a sensitive Vercel variable |
| `STRIPE_SECRET_KEY` | Creates the CAD $15 checkout session | Still required |
| `STRIPE_WEBHOOK_SECRET` | Verifies Stripe webhook signatures | Still required |
| `SIGNAL_ADMIN_EMAIL` | Restricts the admin workspace | Set if the admin workspace is to be used |\n| `NEXT_PUBLIC_SITE_URL` | Canonical origin for metadata, sitemap, robots and checkout return URLs | Must be explicitly correct for each environment |

The canonical public origin is read from `NEXT_PUBLIC_SITE_URL`; set it explicitly for every deployment environment. **Production SEO issue to resolve:** the currently observed production homepage canonical/Open Graph URL and production sitemap point to `https://stone-and-signal.vercel.app`, which currently returns 404. The active `https://signal-services-marketplace.vercel.app` host responds. Confirm the intended canonical hostname (for example, the approved brand domain) before changing production configuration. Do not assume the broken Vercel alias is canonical.

Never commit real values to Git. Use Vercel's encrypted/sensitive environment-variable storage.

## Stripe setup

1. Add the Stripe secret key to Vercel as `STRIPE_SECRET_KEY`.
2. Create a Stripe webhook pointing to `https://stone-and-signal.vercel.app/api/stripe/webhook`.
3. Subscribe to `checkout.session.completed` and `checkout.session.async_payment_succeeded`.
4. Add the webhook signing secret to Vercel as `STRIPE_WEBHOOK_SECRET`.
5. Redeploy the Vercel project, then test a successful CAD $15 checkout and confirm that only the paid listing becomes public.

The webhook verifies the Stripe signature, CAD currency, the $15 amount, the checkout-session ID and employer email before publishing a listing.

## Database

- The application migrations are under `db/migrations/`.
- Confirm the production database has all required migrations before launch.
- The public job board and application endpoints require both `status = 'open'` and `payment_status = 'paid'`.
- Review and explicitly approve `005_job_marketplace_indexes.sql` before applying it to the production Neon branch.

## Authentication and email

- Neon Auth is configured to require email verification and uses one-time codes.
- The production allowlist includes the Vercel production domain and the Cloudflare Worker domain.
- Neon Auth currently uses Neon shared SMTP. Configure a custom SMTP provider and verify delivery before relying on production account emails.

## Deployment and verification

1. Wait for the Vercel deployment quota to permit a new deployment, or choose an approved alternative deployment path.
2. Deploy the latest successful main-branch commit.
3. Verify sign-up, email OTP, sign-in, session persistence and sign-out.
4. Verify public jobs show only paid/open listings.
5. Verify the application page loads the job details before accepting an application.
6. Submit a test application and verify it appears only in the matching employer dashboard.
7. Test employer listing status changes and application status changes.
8. Complete a Stripe test checkout and verify webhook publication.
9. Test the public pages on mobile and desktop.

## Local development

Copy `.env.example` to `.env.local` and replace every placeholder with real values from Neon, Vercel and Stripe. Never commit `.env.local`.
