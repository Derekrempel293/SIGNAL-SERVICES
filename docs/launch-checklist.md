# Production launch checklist

This is an operational checklist, not legal advice or confirmation of regulatory compliance.

## Platform and infrastructure

- [ ] Confirm the Cloudflare Worker `stone-and-signal` is configured as standby; Vercel remains the current primary production host.
- [ ] For the Cloudflare standby environment, configure these GitHub Actions repository secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `NEON_AUTH_BASE_URL`, `NEON_AUTH_COOKIE_SECRET`, `DATABASE_URL`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, and `SIGNAL_ADMIN_EMAIL`.
- [ ] Configure the GitHub Actions repository variable `CLOUDFLARE_WORKER_URL` with the canonical HTTPS Worker/custom-domain origin.
- [ ] Never paste secrets into source control, screenshots or chat.
- [ ] Confirm the Cloudflare standby Worker runtime has the required bindings, including `SIGNAL_ADMIN_EMAIL`, and that the manual deployment workflow binds every required runtime secret. The isolated staging workflow binds its separate staging credentials; it does not change the live Vercel production environment.
- [ ] Confirm the production Neon project, branch and database are the intended targets.
- [ ] Review and apply the database migrations in the README in order.
- [ ] Apply `db/schema.sql` after the migrations to create the marketplace profile/provider/service tables and seed service categories.
- [x] Apply the bundle-checkout index change to the development Neon branch; the non-unique checkout-session index was verified there on 2026-12-28. The migration file is now named `007_allow_bundle_checkout_sessions.sql` after reconciling shared migration numbering.
- [ ] Apply and verify `005_job_marketplace_indexes.sql`, `006_stripe_webhook_events.sql`, and `007_allow_bundle_checkout_sessions.sql` on the intended database before enabling the updated webhook and multi-listing purchases.
- [ ] Confirm the Neon Auth callback/origin configuration matches the final Cloudflare Worker/custom domain.
- [ ] Configure `SIGNAL_ADMIN_EMAIL` as a protected Worker runtime secret/setting and confirm the admin account can sign in.
- [ ] Verify backup, restore and access-control arrangements for the database.

## Cloudflare staging validation

- [ ] Configure `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` GitHub Actions secrets with the minimum required Worker permissions.
- [x] Added a secret-safe GitHub Actions validator. It confirmed `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` are present without printing their values.
- [ ] Add the six missing repository Actions secrets: `STAGING_DATABASE_URL`, `STAGING_NEON_AUTH_BASE_URL`, `STAGING_NEON_AUTH_COOKIE_SECRET` (32+ characters), `STAGING_SIGNAL_ADMIN_EMAIL`, `STAGING_STRIPE_SECRET_KEY` (test-mode `sk_test_`), and `STAGING_STRIPE_WEBHOOK_SECRET` (test-mode `whsec_`). The validator checks presence and formats without exposing values.
  - The staging Neon Auth base URL is `https://ep-bitter-union-bounaflh.neonauth.c-11.us-east-2.aws.neon.tech/neondb/auth`; its trusted origins already include `https://stone-and-signal-staging.derekrempel293.workers.dev`.
- [x] Prepare the separate Neon staging project `signal-services-staging-db`, branch `staging`: applied `004_provider_public_listing_consent.sql`, `006_stripe_webhook_events.sql`, `007_allow_bundle_checkout_sessions.sql`, and `db/schema.sql` in one transaction; verified all readiness tables/columns, 18 seeded service categories, the non-unique bundle checkout index, and zero retained test rows.
- [ ] Configure the isolated staging secrets and run the manual `Deploy isolated Cloudflare staging` workflow from the reviewed integration branch.
- [ ] Verify staging sign-in, admin access, employer checkout, webhook fulfillment, provider consent/publication, and core request flows without using production credentials or data.

## Stripe and payments

- [ ] For standby validation, use a Stripe test-mode key as the GitHub Actions `STRIPE_SECRET_KEY` secret; verify the deployment workflow binds it as a Worker runtime secret. Do not use live keys until the standby review is approved.
- [ ] Register `https://YOUR_DOMAIN/api/stripe/webhook` in Stripe.
- [ ] Subscribe to `checkout.session.completed` and `checkout.session.async_payment_succeeded`.
- [ ] Store the test-mode webhook signing secret as the GitHub Actions `STRIPE_WEBHOOK_SECRET` secret; verify it is bound to the standby Worker runtime.
- [ ] Test a single CAD $15 listing in Stripe test mode.
- [ ] Test a multi-listing bundle in test mode and verify every listing is attached to the same checkout session.
- [ ] Verify unpaid/cancelled checkout drafts never become public.
- [ ] Verify duplicate webhook delivery does not create duplicate listings or corrupt payment status; event IDs are recorded in `public.stripe_webhook_events`.
- [ ] Verify refunds and chargebacks have a documented manual process; automatic refund-state synchronization is not yet implemented.

## Marketplace operations

- [ ] Test provider application submission and separate public-listing consent.
- [ ] Test admin review and provider publication using a test applicant account.
- [ ] Confirm a provider can edit only their own listing.
- [ ] Test customer requests and admin status updates.
- [ ] Test job applications, employer ownership checks and worker application history.
- [ ] Confirm employer responsibility for wages and employment standards is clearly disclosed.
- [ ] Keep the mobility division enquiry-only until transport licensing, insurance, driver/vehicle screening and operating requirements are verified.

## Privacy, legal and trust

- [ ] Obtain appropriate legal review of marketplace terms, privacy notice, provider terms, employer terms and customer disclosures.
- [ ] Confirm privacy collection, use, retention, deletion, access and breach-response procedures for the actual operating jurisdictions.
- [ ] Review worker classification, employment agency, payroll and employment standards implications for each staffing model.
- [ ] Confirm consumer-protection, advertising, tax and payment disclosures.
- [ ] Confirm all required permits, professional qualifications and insurance for regulated service categories.
- [ ] Publish clear complaint, cancellation, refund and dispute processes.

## Search and launch

- [ ] Configure a non-production Cloudflare standby URL in the GitHub Actions `CLOUDFLARE_WORKER_URL` variable; confirm the deployment supplies `NEXT_PUBLIC_SITE_URL`. Keep the primary public domain on Vercel until an approved failover test is complete.
- [ ] Verify `/sitemap.xml` and `/robots.txt` on the production domain.
- [ ] Verify page titles, descriptions, canonical URLs and social preview images.
- [ ] Add the domain to Google Search Console and submit the sitemap.
- [ ] Test navigation, forms, account flows and layouts on mobile and desktop.
- [ ] Run the production build and verify the deployed version before announcing launch.
