# Production launch checklist

This is an operational checklist, not legal advice or confirmation of regulatory compliance.

## Platform and infrastructure

- [ ] Confirm the production Vercel project is linked to the intended GitHub repository and branch.
- [ ] Configure all production environment variables in Vercel; never paste secrets into source control.
- [ ] Confirm the production Neon project, branch and database are the intended targets.
- [ ] Review and apply the database migrations in the README in order.
- [ ] Apply `db/schema.sql` after the migrations to create the marketplace profile/provider/service tables and seed service categories.
- [x] Apply `005_allow_bundle_checkout_sessions.sql` to the development Neon branch; the non-unique checkout-session index was verified there on 2026-12-28.
- [ ] Apply and verify `005_allow_bundle_checkout_sessions.sql` on the intended production Neon branch before enabling multi-listing purchases in production.
- [ ] Confirm the Neon Auth callback/origin configuration matches the final custom domain.
- [ ] Confirm the admin email environment variable is correct and the admin account can sign in.
- [ ] Verify backup, restore and access-control arrangements for the database.

## Stripe and payments

- [ ] Add the production Stripe secret key to Vercel as a server-side environment variable.
- [ ] Register `https://YOUR_DOMAIN/api/stripe/webhook` in Stripe.
- [ ] Subscribe to `checkout.session.completed` and `checkout.session.async_payment_succeeded`.
- [ ] Store the webhook signing secret in Vercel as `STRIPE_WEBHOOK_SECRET`.
- [ ] Test a single CAD $15 listing in Stripe test mode.
- [ ] Test a multi-listing bundle in test mode and verify every listing is attached to the same checkout session.
- [ ] Verify unpaid/cancelled checkout drafts never become public.
- [ ] Verify duplicate webhook delivery does not create duplicate listings or corrupt payment status.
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

- [ ] Connect the final custom domain and set `NEXT_PUBLIC_SITE_URL` to its canonical HTTPS origin.
- [ ] Verify `/sitemap.xml` and `/robots.txt` on the production domain.
- [ ] Verify page titles, descriptions, canonical URLs and social preview images.
- [ ] Add the domain to Google Search Console and submit the sitemap.
- [ ] Test navigation, forms, account flows and layouts on mobile and desktop.
- [ ] Run the production build and verify the deployed version before announcing launch.
