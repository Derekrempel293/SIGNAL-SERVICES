ALTER TABLE public.job_listings
  ADD COLUMN IF NOT EXISTS payment_status text NOT NULL DEFAULT 'paid',
  ADD COLUMN IF NOT EXISTS stripe_checkout_session_id text,
  ADD COLUMN IF NOT EXISTS stripe_payment_intent_id text;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'job_listings_payment_status_check'
      AND conrelid = 'public.job_listings'::regclass
  ) THEN
    ALTER TABLE public.job_listings
      ADD CONSTRAINT job_listings_payment_status_check
      CHECK (payment_status IN ('unpaid', 'paid', 'refunded'));
  END IF;
END $$;

CREATE UNIQUE INDEX IF NOT EXISTS idx_job_listings_stripe_checkout_session
  ON public.job_listings (stripe_checkout_session_id)
  WHERE stripe_checkout_session_id IS NOT NULL;
