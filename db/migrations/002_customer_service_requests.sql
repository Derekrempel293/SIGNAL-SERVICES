-- Run once in the Neon SQL Editor to enable customer job requests.
-- This public intake table is separate from authenticated marketplace user records.
CREATE TABLE IF NOT EXISTS customer_service_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  category TEXT NOT NULL,
  service_area TEXT NOT NULL,
  title TEXT NOT NULL,
  details TEXT NOT NULL,
  preferred_date DATE,
  status TEXT NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'reviewing', 'matched', 'closed', 'spam')),
  consented_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_customer_service_requests_status_created
  ON customer_service_requests(status, created_at DESC);
