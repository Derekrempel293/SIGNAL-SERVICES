# Cloudflare Workers secondary deployment

This is a **secondary test deployment** for STONE & SIGNAL. Keep the existing Vercel project, production domain/DNS, Neon production database, and live Stripe webhook unchanged until the Cloudflare copy passes the verification checklist below.

## Project facts checked

- Framework: Next.js 16, React 19.
- App Router project with `app/`, `public/`, `next.config.ts`, and root `proxy.ts`.
- Authentication middleware is implemented in `proxy.ts`.
- Server-side integrations use Neon and Stripe.
- Existing Vercel/Next.js scripts must remain available during the trial.
- Intended Worker name: `signal-services-secondary`.

Cloudflare currently recommends vinext for Next.js 16 on Workers. vinext is still a compatibility-sensitive migration path: run its scanner and test the actual application before relying on it for production.

## One-time setup (run from the repository root)

Use Node.js 22 or later and a clean working tree.

1. Check application compatibility:

   ```bash
   npx vinext check
   ```

   Review every reported unsupported feature. Do not proceed if authentication, route handlers, server actions, or required Next.js APIs are reported as incompatible.

2. Initialize Cloudflare Workers support non-destructively:

   ```bash
   npx vinext init --platform=cloudflare --name=signal-services-secondary --cdn-cache=none --data-cache=none --image-optimization=none
   ```

   The explicit `none` settings are conservative starting values, not a claim that caching or image optimization are unnecessary. Revisit them after the compatibility check and application tests. If the app depends on ISR, `revalidatePath`, `revalidateTag`, `use cache`, or Next image optimization, choose and configure the appropriate Cloudflare-backed options before deployment.

3. Review and commit the initializer's generated source configuration and package changes. The Cloudflare initializer should add the vinext/Vite dependencies, scripts, `vite.config.ts`, and `cloudflare.config.ts`. Keep the existing `next dev` and `next build` scripts intact.

4. Run both toolchains and compare results:

   ```bash
   npm run dev
   npm run build
   npm run dev:vinext
   npm run build:vinext
   ```

   Do not merge the Cloudflare setup into the production branch until both build paths and the checks below pass.

5. Authenticate the deployment operator with Cloudflare, then deploy the Worker as a preview/secondary endpoint using the generated vinext Cloudflare deployment command:

   ```bash
   npx @vinext/cloudflare deploy
   ```

   The command requires Cloudflare authentication. Do not put an API token in source control, a README, a chat message, or a committed `.env` file.

## Cloudflare runtime variables

Configure these as Worker environment variables/secrets in the Cloudflare dashboard. Never commit their values.

| Variable | Configuration |
|---|---|
| `DATABASE_URL` | Prefer a dedicated Neon preview branch for initial testing; do not point an unverified preview at production data. |
| `NEON_AUTH_BASE_URL` | The matching Neon Auth project URL. |
| `NEON_AUTH_COOKIE_SECRET` | A newly generated strong secret for this deployment. |
| `SIGNAL_ADMIN_EMAIL` | The intended admin account email. |
| `NEXT_PUBLIC_SITE_URL` | The Cloudflare Worker preview URL after it exists. |
| `STRIPE_SECRET_KEY` | Stripe test-mode secret key for preview testing. |
| `STRIPE_WEBHOOK_SECRET` | A separate webhook signing secret for the Cloudflare preview endpoint. |

Do not reuse production Stripe credentials for an unverified preview. Create a separate Stripe test-mode webhook targeting the Cloudflare preview's Stripe webhook route. Keep the current Vercel production webhook active.

If Neon Auth requires an allowed-origin or callback URL, add the Cloudflare preview origin in Neon Auth without removing the existing production origin.

## Verification before any production switch

- [ ] Home page loads over HTTPS.
- [ ] All five divisions load and retain their distinct styling and navigation: Employers & Staffing; Services & Customers; Media & Advertising; Mobility & Delivery; Freelance, Skills & Lifestyle.
- [ ] Static assets, uploaded/public images, and responsive layouts render correctly.
- [ ] Sign-in, sign-out, session cookies, protected account routes, and admin route protection work.
- [ ] Job, provider, and customer-service API routes work.
- [ ] Database reads and writes use the preview Neon branch.
- [ ] Stripe test-mode checkout and signed test webhook work; no live charges.
- [ ] Error logs, request limits, and performance are reviewed.
- [ ] Existing Vercel production site and DNS remain unchanged throughout testing.

## Rollback

The Cloudflare Worker is additive. If any test fails, stop using the preview URL and leave Vercel and its DNS/webhook configuration unchanged. Do not promote Cloudflare or change the primary domain until the full verification checklist passes.

## Current limitation

The repository connector can prepare GitHub changes, but it cannot authenticate to the Cloudflare account, execute the local vinext compatibility scanner/initializer, configure dashboard secrets, or deploy the Worker. Those steps require an authenticated Cloudflare environment. This document records the exact safe handoff so the migration is not guessed or applied blindly.
