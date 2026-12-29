# Standby hosting and incident runbook

## Current operating model

- Vercel is the primary production host.
- Cloudflare Workers is the planned secondary host.
- The repository's Cloudflare build is validated in GitHub Actions, but a successful build is not a Cloudflare deployment.
- Automatic traffic failover is not configured by this repository. Do not assume that a second deployment, a `workers.dev` URL, or a passing build will redirect the public domain.
- Do not change DNS, production traffic, or Vercel settings as part of routine feature-branch work.

## Health check

The application exposes `GET /api/health`. A healthy response is HTTP 200 with JSON similar to:

```json
{ "status": "ok", "service": "stone-and-signal" }
```

The endpoint is a lightweight process/route check. It does not prove that Neon, Neon Auth, Stripe, email, or every marketplace workflow is healthy. Check those dependencies separately before declaring the full service healthy.

## Before enabling Cloudflare standby

1. Start the manual staging workflow from the exact reviewed integration/release branch you intend to test and deploy it to the isolated `stone-and-signal-staging` Worker using the manual `Deploy isolated Cloudflare staging` GitHub Actions workflow. The workflow checks out the selected branch and uses separate `STAGING_*` secrets and test-mode Stripe credentials.
2. Configure and verify all required environment variables and secrets in the Cloudflare environment. Never copy production secrets into source control or CI placeholders.
3. Confirm the Worker can reach the intended Neon database and Neon Auth configuration. Verify that both hosting environments use the intended shared production data only after an explicit production-readiness review.
4. Configure and test Stripe webhook delivery for the actual public endpoint. Avoid having two production webhook destinations process the same events unless duplicate handling has been verified.
5. Test sign-in, employer posting/payment, webhook confirmation, provider consent/publication, and core customer flows on the standby environment.
6. Decide on a traffic-switching mechanism, health thresholds, DNS/traffic TTL behavior, ownership, and rollback procedure. Test it without affecting customers.
7. Record the exact release commit and environment configuration that passed the standby test.

## Staging database preparation status

The separate Neon project `signal-services-staging-db`, branch `staging`, has the marketplace schema prepared. The provider public-listing consent column, Stripe webhook event ledger, non-unique bundle checkout-session index, marketplace profile/service tables, and 18 service categories were applied and verified. The staging job, application, provider, customer-request, service-listing, service-request, and Stripe-event tables contain no operational/test records. This does not mean the staging Worker is deployed or that credentials are configured. Before testing, configure the isolated `STAGING_*` GitHub Actions secrets, run the manual staging workflow from the reviewed integration branch, and verify `/api/health/ready`.

## Manual incident procedure

1. Confirm the incident and determine whether it is isolated to Vercel, the application release, or a shared dependency such as Neon or Stripe. A shared dependency outage will not be fixed by changing hosts.
2. Check the primary and standby health endpoints and perform the critical workflow checks above.
3. Identify the last tested, compatible release and confirm its database migrations and external integrations.
4. Have the authorized operator approve any production traffic change. Use only the previously tested traffic-switching procedure; this runbook does not authorize or perform DNS changes.
5. Verify customer-facing pages, authentication, payment/webhook processing, and data consistency after the switch.
6. Communicate the incident and maintain a record of the time, release commit, checks, and traffic changes.

## Recovery and return to primary

1. Diagnose and correct the primary-host issue without making unreviewed database or schema changes.
2. Validate Vercel with the same health and critical workflow checks.
3. Obtain approval from the authorized operator before switching traffic back.
4. Monitor errors, authentication, payments, and data consistency after returning to Vercel.
5. Review the incident and update this procedure based on what was learned.

## Safety boundaries

- Never treat CI success as proof of a live deployment.
- Never switch production traffic based on the health endpoint alone.
- Never apply migrations to production as an improvised failover step.
- Keep Vercel as primary unless the owner explicitly approves a change.
- Keep Cloudflare as standby until deployment, secrets, shared dependencies, integrations, and traffic switching have all been tested.
