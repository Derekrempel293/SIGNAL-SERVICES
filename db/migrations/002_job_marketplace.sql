CREATE TABLE IF NOT EXISTS public.job_listings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL CHECK (char_length(title) BETWEEN 4 AND 120),
  description text NOT NULL CHECK (char_length(description) BETWEEN 20 AND 3000),
  category text NOT NULL CHECK (char_length(category) BETWEEN 2 AND 80),
  location text NOT NULL CHECK (char_length(location) BETWEEN 2 AND 120),
  schedule_type text NOT NULL CHECK (schedule_type IN ('daily', 'weekly')),
  start_date date,
  end_date date,
  pay_amount_cents integer CHECK (pay_amount_cents IS NULL OR pay_amount_cents >= 0),
  pay_unit text NOT NULL DEFAULT 'hour' CHECK (pay_unit IN ('hour', 'shift', 'fixed')),
  openings integer NOT NULL DEFAULT 1 CHECK (openings BETWEEN 1 AND 100),
  employer_name text NOT NULL CHECK (char_length(employer_name) BETWEEN 2 AND 120),
  employer_email text NOT NULL,
  status text NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'paused', 'filled', 'closed')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (end_date IS NULL OR start_date IS NULL OR end_date >= start_date)
);
CREATE INDEX IF NOT EXISTS idx_job_listings_open_created ON public.job_listings (status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_job_listings_category_location ON public.job_listings (category, location);
