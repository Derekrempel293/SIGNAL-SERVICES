# STONE & SIGNAL — Cloudflare staging

This is a separate staging target. The existing Vercel production deployment and the existing `stone-and-signal` Worker are not replaced by these steps.

## Architecture

- Next.js 16 is adapted for Workers with `@opennextjs/cloudflare`.
- The default Wrangler target remains `stone-and-signal`.
- The named Wrangler environment `staging` deploys as `stone-and-signal-staging`.
- Staging uses its own Worker URL and self-reference binding.
- No production DNS, Vercel configuration, or production Worker is changed by the staging build.

## Local checks

Install dependencies and build the staging Worker:

```bash
npm install
npm run build:cloudflare
npx wrangler deploy --dry-run --env staging
```

To preview locally in the Workers runtime:

```bash
npm run preview:cloudflare
```

A dry run validates packaging only. It does not prove that remote authentication, database access, payments, or email work.

## Before a remote staging deployment

1. Create an isolated Neon staging branch from the production schema. Do not use the production database for write tests.
2. Obtain that branch's own `DATABASE_URL` and `NEON_AUTH_BASE_URL`.
3. Add the staging origin to the staging branch's Neon Auth trusted domains.
4. Create a staging-only `NEON_AUTH_COOKIE_SECRET`.
5. Configure staging-only Stripe test credentials and a test webhook secret. Never use live Stripe credentials for staging.
6. Add the values as Worker secrets to `stone-and-signal-staging` using Wrangler's secret workflow or the Cloudflare dashboard. Do not commit them or paste them into source files.
7. Deploy with `npm run deploy:cloudflare:staging`.
8. Verify sign-up, sign-in, session persistence, public pages, API validation, job posting, applications, and test checkout against the isolated staging database.

## Required staging configuration\n\nSet the non-secret build variable `NEXT_PUBLIC_SITE_URL` to `https://stone-and-signal-staging.derekrempel293.workers.dev` for staging builds. The app uses this value for metadata, canonical URLs, robots and sitemap output.\n\n## Required staging secrets

- `DATABASE_URL`
- `NEON_AUTH_BASE_URL`
- `NEON_AUTH_COOKIE_SECRET`
- `STRIPE_SECRET_KEY` (test-mode key only)
- `STRIPE_WEBHOOK_SECRET` (staging test webhook only)

The application currently derives its canonical public URL from hardcoded Vercel metadata/robots/sitemap configuration. Before Cloudflare becomes the production host, make that origin environment-driven and verify canonical URLs, robots, sitemap, auth redirects, and Stripe webhook URLs.

## Production cutover gate

Do not change production DNS, custom domains, Vercel hosting, or the existing production Worker until staging has passed the full test plan and the owner explicitly approves the cutover.
