CREATE TABLE IF NOT EXISTS public.job_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id uuid NOT NULL REFERENCES public.job_listings(id) ON DELETE CASCADE,
  applicant_name text NOT NULL CHECK (char_length(applicant_name) BETWEEN 2 AND 120),
  applicant_email text NOT NULL,
  applicant_phone text,
  message text NOT NULL CHECK (char_length(message) BETWEEN 10 AND 2000),
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new','reviewing','accepted','declined')),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(job_id, applicant_email)
);
CREATE INDEX IF NOT EXISTS idx_job_applications_job_created ON public.job_applications(job_id,created_at DESC);
