-- Query indexes for the paid public marketplace and authenticated dashboards.
CREATE INDEX IF NOT EXISTS idx_job_listings_paid_open_created
  ON public.job_listings (created_at DESC)
  WHERE status = 'open' AND payment_status = 'paid';

CREATE INDEX IF NOT EXISTS idx_job_listings_employer_paid
  ON public.job_listings (lower(employer_email), created_at DESC)
  WHERE payment_status = 'paid';

CREATE INDEX IF NOT EXISTS idx_job_applications_applicant_email_created
  ON public.job_applications (lower(applicant_email), created_at DESC);
