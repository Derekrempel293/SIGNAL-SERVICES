-- A single Stripe Checkout Session may cover multiple job listings.
-- Replace the earlier unique index with a regular lookup index.
DROP INDEX IF EXISTS public.idx_job_listings_stripe_checkout_session;
CREATE INDEX IF NOT EXISTS idx_job_listings_stripe_checkout_session
  ON public.job_listings (stripe_checkout_session_id)
  WHERE stripe_checkout_session_id IS NOT NULL;
