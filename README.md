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
9. `db/migrations/005_allow_bundle_checkout_sessions.sql`

Some earlier migrations intentionally use `CREATE TABLE IF NOT EXISTS` so repeated setup does not recreate existing tables. The Stripe payment migrations add payment tracking and ensure the checkout-session lookup index is non-unique, because one Stripe Checkout Session can pay for several job listings. Apply both payment migrations to the same database used by the deployed app before enabling multi-listing purchases.

The application also expects the Neon Auth managed schema and the public provider/service tables described in `db/schema.sql`.

Authentication is managed by Neon Better Auth. Its identity, account and session tables live in Neon's `neon_auth` schema and are provisioned by Neon; the application must not create or query parallel `public.user`, `public.session`, `public.account` or `public.verification` tables. Migration `003_auth_and_admin.sql` creates only marketplace intake and rate-limit tables. The separate `public.users` table in `db/schema.sql` is the marketplace profile identity mirror, linked to a signed-in Neon Auth user by verified email when a provider profile is published.

## Build and checks

```bash
npm run build
npm run preview
```

GitHub Actions validates the normal Next.js build and the isolated vinext/Cloudflare Worker build. A successful build does not mean the app has been deployed or that external services are configured.

## Cloudflare Workers secondary

Vercel remains the primary production host. Cloudflare Workers is a separately tested standby; this setup does not change the public domain, DNS, Vercel deployment, or live Stripe webhook.

The isolated `cloudflare-secondary-prep` branch uses vinext and the Cloudflare Vite plugin. Its configuration is in `vite.config.ts` and `cloudflare.config.ts`; the intended Worker is `signal-services-secondary`.

- Run the normal Next.js build with `npm run build`.
- Check compatibility and build the Worker through `.github/workflows/cloudflare-compatibility.yml`.
- Read `docs/cloudflare-workers-secondary.md` for compatibility review, required secrets, preview tests, and rollback.
- The workflow `.github/workflows/cloudflare-secondary-deploy.yml` runs only when explicitly dispatched or when a preparation-branch commit message contains `[deploy-secondary]`. A marked commit deploys only after the Cloudflare URL and credentials are configured; ordinary pushes do not deploy.

A successful build or a deployed `workers.dev` URL does not configure automatic failover. Do not switch DNS or production traffic until authentication, Neon, Stripe test webhooks, application flows, monitoring, and rollback have all been verified. Keep Vercel primary.

## Marketplace operating boundaries

- Employer job listings cost CAD $15 per listing. Volume tiers are displayed, but no discount or points system is active yet.
- Job listings remain unpublished until Stripe confirms payment through the signed webhook.
- Provider approval and identity/credential verification are separate. Public directory publication requires the applicant's separate consent.
- Mobility is enquiry-only. Passenger bookings, driver dispatch and live delivery booking are not enabled.
- Employers remain responsible for wages and their employment-law obligations.
- Licensing, insurance, privacy terms, consumer disclosures and other launch requirements must be checked for the actual services and locations before public launch.

## Vercel deployment

The existing Vercel workflow can remain separate. Connect the GitHub repository to the Vercel project only if you intend to keep Vercel as a deployment target, and verify its environment variables and production settings before promoting any deployment.
