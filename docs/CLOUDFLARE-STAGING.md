# STONE & SIGNAL — Cloudflare staging

This is a separate staging target. Vercel remains the current primary production host. The existing `stone-and-signal` Worker is not replaced by this workflow.

## Architecture

- Next.js 16 is adapted for Workers with `@opennextjs/cloudflare`.
- The default Wrangler target remains `stone-and-signal`.
- The named Wrangler environment `staging` deploys as `stone-and-signal-staging`.
- Staging uses its own Worker URL and self-reference binding.
- The staging deploy workflow is restricted to the dedicated integration branch: `integration/marketplace-mainline-20261229`.
- No production DNS, Vercel configuration, production Worker, or production database is changed by the staging deployment workflow.

## Staging database and authentication

A separate Neon project named `signal-services-staging-db` has been provisioned in `aws-us-east-2`. Its `staging` branch has the required marketplace schema and migrations applied, including provider public-listing consent, Stripe webhook event ledger, and bundle checkout index. The staging Auth base URL is specific to this project.

The staging database is isolated; no production applicant, customer, or account records were copied. The deployment validator checks that the database host and Neon Auth URL match the expected staging project so production credentials cannot be substituted accidentally.

## Required GitHub Actions repository secrets

Open [GitHub Actions secrets](https://github.com/Derekrempel293/SIGNAL-SERVICES/settings/secrets/actions) and add each of these as a separate repository secret:

| Secret name | What it must contain |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | Cloudflare API token with least-privilege permission to edit Workers Scripts for this account |
| `CLOUDFLARE_ACCOUNT_ID` | The 32-character Cloudflare account ID |
| `STAGING_DATABASE_URL` | Connection string for the `signal-services-staging-db` project's `staging` branch |
| `STAGING_NEON_AUTH_BASE_URL` | Neon Auth base URL for that same staging branch |
| `STAGING_NEON_AUTH_COOKIE_SECRET` | Unique random secret of at least 32 characters; never reuse production's value |
| `STAGING_SIGNAL_ADMIN_EMAIL` | Email address that should be authorized for the staging admin workspace |
| `STAGING_STRIPE_SECRET_KEY` | Stripe **test-mode** secret key beginning with `sk_test_` |
| `STAGING_STRIPE_WEBHOOK_SECRET` | Signing secret for the staging test webhook, beginning with `whsec_` |

Do not paste secret values into ChatGPT, commit them, or reuse production database, Auth, or Stripe credentials for staging. The workflow validates formats and project identity without printing values.

## Deploy staging

After all eight secrets are configured:

1. Open the repository's **Actions** tab.
2. Select **Deploy isolated Cloudflare staging**.
3. Choose **Run workflow**.
4. Select branch `integration/marketplace-mainline-20261229` (the workflow intentionally refuses any other branch).
5. Start the workflow and wait for the deployment and readiness checks to finish.

The workflow builds the staging Worker, deploys only Wrangler's `staging` environment, binds the isolated runtime secrets, and checks the public Worker URL plus `/api/health/ready`.

Staging URL: https://stone-and-signal-staging.derekrempel293.workers.dev

## Stripe staging webhook

Create a Stripe **test-mode** webhook endpoint at:

```text
https://stone-and-signal-staging.derekrempel293.workers.dev/api/stripe/webhook
```

Subscribe to:

- `checkout.session.completed`
- `checkout.session.async_payment_succeeded`

Store its test signing secret in `STAGING_STRIPE_WEBHOOK_SECRET`. The key in `STAGING_STRIPE_SECRET_KEY` must also be test mode. Never use a live `sk_live_` key or live webhook secret in staging.

## Required end-to-end tests after deployment

- Sign up, verify the email OTP, sign in, persist a session, and sign out.
- Confirm admin access is limited to the configured verified staging admin identity.
- Submit a single daily listing and confirm the hosted Checkout total is CAD $15.
- Submit a bundle and confirm CAD $15 multiplied by the listing count.
- Complete a test payment and confirm only the matching paid listings become public.
- Cancel checkout and confirm unpaid drafts are not public.
- Replay a webhook event and confirm fulfillment remains idempotent.
- Verify provider public listing requires explicit consent.
- Verify service requests and employer/provider ownership boundaries.
- Confirm `/api/health/ready` returns 200 only after the required runtime configuration and schema are present.

A build or Wrangler dry run does not prove remote authentication, database access, email delivery, payment or webhook behavior.

## Local checks

```bash
npm ci
npm run build:cloudflare
npx wrangler deploy --dry-run --env staging
```

## Production cutover gate

Do not change production DNS, custom domains, Vercel hosting, production Worker secrets, or the production Neon branch until staging has passed the full test plan and the owner explicitly approves the cutover.
