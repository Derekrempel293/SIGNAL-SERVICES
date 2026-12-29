# STONE & SIGNAL — Cloudflare staging

This is a separate staging target maintained on the `cloudflare-staging` Git branch. The existing Vercel production deployment and the existing `stone-and-signal` Worker are not targeted by staging deployments. Keep staging-only work on this branch: the pre-existing Cloudflare build trigger watches `main` and deploys to the original Worker.

## Architecture

- Next.js 16 is adapted for Workers with `@opennextjs/cloudflare`.
- The default Wrangler target remains `stone-and-signal`.
- The named Wrangler environment `staging` deploys as `stone-and-signal-staging`.
- Staging uses its own Worker URL and self-reference binding.
- No production DNS, Vercel configuration, or production Worker is changed by the staging deployment workflow.

## Staging database and authentication

A separate Neon project named `signal-services-staging-db` has been provisioned in `aws-us-east-2`. The `staging` branch has the eight SQL migration files applied and a separate Better Auth integration. Email/password sign-in uses OTP verification, and the staging Worker origin is allowlisted.

The staging database contains schema only; no production applicant, customer, or account records were copied.

## Required GitHub Actions secrets

Before the first remote deployment, add these repository secrets under **GitHub → Settings → Secrets and variables → Actions → New repository secret**:

- `CLOUDFLARE_API_TOKEN`: API token with permission to edit Workers Scripts for this account.
- `CLOUDFLARE_ACCOUNT_ID`: Cloudflare account ID.
- `STAGING_DATABASE_URL`: connection string from the `signal-services-staging-db` project's `staging` branch.
- `STAGING_NEON_AUTH_BASE_URL`: base URL from that staging branch's Neon Auth configuration.
- `STAGING_NEON_AUTH_COOKIE_SECRET`: generate a unique random value of at least 32 bytes; do not reuse production's secret.

The workflow builds and deploys only the named `staging` Wrangler environment, then binds the three staging runtime secrets. It never targets the default production Worker.

## Deploy

After adding all five GitHub secrets, keep the source branch set to `cloudflare-staging` when running the workflow. Do not choose `main`.

1. Open the repository's **Actions** tab.
2. Select **Deploy Cloudflare staging**.
3. Choose **Run workflow** on `main`.
4. Wait for the deployment job to finish.
5. Test `https://stone-and-signal-staging.derekrempel293.workers.dev`.

The first deployment does not configure Stripe. Checkout should remain unavailable until separate Stripe test-mode credentials and a staging test webhook are configured. Never use live Stripe credentials for staging.

## Local checks

Install dependencies and build the staging Worker:

```bash
npm install
npm run build:cloudflare
npx wrangler deploy --dry-run --env staging
```

A dry run validates packaging only. It does not prove that remote authentication, database access, payments, or email work.

## Required staging configuration

Set the non-secret build variable `NEXT_PUBLIC_SITE_URL` to `https://stone-and-signal-staging.derekrempel293.workers.dev` for staging builds. The app uses this value for metadata, canonical URLs, robots and sitemap output.

## Production cutover gate

Do not change production DNS, custom domains, Vercel hosting, or the existing production Worker until staging has passed the full test plan and the owner explicitly approves the cutover.
