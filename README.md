# STONE & SIGNAL

STONE & SIGNAL is a Winnipeg-focused local marketplace with five connected divisions:

- Employers & Staffing
- Services & Customers
- Media & Advertising
- Mobility & Delivery
- Freelance, Skills & Lifestyle

Each division has its own visual identity and links back into the shared marketplace.

## Local development

Requirements: Node.js 22 or later and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Environment variables

Set these in `.env.local` for local work and in the hosting provider's environment settings for each deployed environment:

- `DATABASE_URL`: Neon Postgres connection string.
- `NEON_AUTH_BASE_URL`: Neon Auth base URL for the project.
- `NEON_AUTH_COOKIE_SECRET`: long, random cookie-signing secret.
- `SIGNAL_ADMIN_EMAIL`: email address allowed to access the admin workspace.
- `NEXT_PUBLIC_SITE_URL`: canonical public website origin.
- `STRIPE_SECRET_KEY`: Stripe secret key; keep server-side only.
- `STRIPE_WEBHOOK_SECRET`: signing secret for the Stripe webhook endpoint.

Never commit `.env.local`, production credentials, API keys or webhook secrets. Do not send secrets through chat or issue comments.

## Database migrations

Run the SQL files against the intended Neon branch, in dependency order. Review the target branch before applying any migration:

1. `db/migrations/001_provider_applications.sql`
2. `db/migrations/002_customer_service_requests.sql`
3. `db/migrations/002_job_marketplace.sql`
4. `db/migrations/003_job_applications.sql`
5. `db/migrations/003_auth_and_admin.sql`
6. `db/migrations/003_form_submission_limits.sql`
7. `db/migrations/004_provider_public_listing_consent.sql`
8. `db/migrations/004_stripe_job_payments.sql`
9. `db/migrations/005_job_marketplace_indexes.sql`
10. `db/migrations/006_stripe_webhook_events.sql`
11. `db/migrations/007_allow_bundle_checkout_sessions.sql`

Some earlier migrations intentionally use `CREATE TABLE IF NOT EXISTS` so repeated setup does not recreate existing tables. The Stripe payment migrations add payment tracking, an idempotent webhook event ledger, and a non-unique checkout-session lookup index because one Stripe Checkout Session can pay for several job listings. Apply migrations 004, 006 and 007 to the same database used by the deployed app before enabling multi-listing purchases. Migration 005 adds query indexes for the public marketplace and authenticated dashboards.

After the migrations above, apply `db/schema.sql` to create the marketplace profile, provider, service-category, service-listing, request, quote and review tables and seed the service categories. This is a separate required schema script; it is not included in the numbered migrations. The application also expects the Neon Auth managed schema, which is provisioned by Neon.

Authentication is managed by Neon Better Auth. Its identity, account and session tables live in Neon's `neon_auth` schema and are provisioned by Neon; the application must not create or query parallel `public.user`, `public.session`, `public.account` or `public.verification` tables. Migration `003_auth_and_admin.sql` creates only marketplace intake and rate-limit tables. The separate `public.users` table in `db/schema.sql` is the marketplace profile identity mirror, linked to a signed-in Neon Auth user by verified email when a provider profile is published.

## Build and checks

```bash
npm run build
npm run preview
```

GitHub Actions runs the OpenNext Cloudflare build on branch and pull-request updates. This validates both the Next.js build and Cloudflare Worker adaptation. A successful build does not mean the app has been deployed or that external services are configured.

## Cloudflare Workers standby deployment

Vercel remains the current primary production host. Cloudflare Workers is a planned standby host; this repository's Cloudflare build and manual deployment workflow do not switch production traffic or establish automatic failover. Keep the existing primary host and DNS unchanged unless the owner explicitly approves a tested traffic change.

Cloudflare currently recommends vinext for new Next.js projects. This repository already uses Next.js 16 and has application features that need compatibility validation, so this first deployment path uses the documented OpenNext adapter to minimize framework changes. Reassess vinext only after feature-by-feature testing; do not migrate the framework as part of the initial hosting setup.

This repository is configured for the OpenNext Cloudflare adapter and Cloudflare Workers (not Cloudflare Pages).

- Worker name: `stone-and-signal`
- Wrangler configuration: `wrangler.jsonc`
- OpenNext configuration: `open-next.config.ts`
- Build command in Cloudflare Workers Builds: `npx opennextjs-cloudflare build`
- Deploy command in Cloudflare Workers Builds: `npx opennextjs-cloudflare deploy`
- Node.js compatibility is enabled in `wrangler.jsonc`.

Connect this GitHub repository in Cloudflare Workers & Pages > Create application > Workers Builds only for the standby environment. Keep `main` as the source branch for the manually approved standby release; use a reviewed branch for previews and staging only after it has passed CI and database checks. Configure the environment variables listed above for the standby environment. Do not put secrets in GitHub source files. Do not point the public domain at this Worker until the standby runbook's checks and an owner-approved traffic-switch plan are complete.

The isolated staging deployment is available as a manual GitHub Actions workflow (Deploy isolated Cloudflare staging). Start the workflow from the exact reviewed branch you intend to test; it checks out that selected branch, targets `stone-and-signal-staging`, requires separate `STAGING_*` secrets and a Stripe test-mode key, and does not change production DNS or traffic. The local Cloudflare preview command is `npm run preview`. A real Cloudflare deployment requires an authenticated Cloudflare account and configured Worker environment variables; the repository configuration alone does not deploy it.

## Marketplace operating boundaries

- Employer job listings cost CAD $15 per listing. Volume tiers are displayed, but no discount or points system is active yet.
- Job listings remain unpublished until Stripe confirms payment through the signed webhook.
- Provider approval and identity/credential verification are separate. Public directory publication requires the applicant's separate consent.
- Mobility is enquiry-only. Passenger bookings, driver dispatch and live delivery booking are not enabled.
- Employers remain responsible for wages and their employment-law obligations.
- Licensing, insurance, privacy terms, consumer disclosures and other launch requirements must be checked for the actual services and locations before public launch.

## Vercel deployment

The existing Vercel workflow can remain separate. Connect the GitHub repository to the Vercel project only if you intend to keep Vercel as a deployment target, and verify its environment variables and production settings before promoting any deployment.
