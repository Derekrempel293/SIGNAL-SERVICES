-- SIGNAL SERVICES: provider/admin intake tables and API rate-limit storage.
-- Authentication is provided by Neon Managed Better Auth in the neon_auth schema.
-- Do not create a second Better Auth user/session/account schema in public.
-- Run this migration against the intended Neon branch after reviewing the target.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS provider_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  business_name TEXT,
  category TEXT NOT NULL,
  service_area TEXT NOT NULL,
  details TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'reviewing', 'approved', 'declined')),
  consented_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_provider_applications_status_created ON provider_applications(status, created_at DESC);

CREATE TABLE IF NOT EXISTS customer_service_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  category TEXT NOT NULL,
  service_area TEXT NOT NULL,
  title TEXT NOT NULL,
  details TEXT NOT NULL,
  preferred_date DATE,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'reviewing', 'matched', 'closed', 'spam')),
  consented_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_customer_service_requests_status_created ON customer_service_requests(status, created_at DESC);

-- Atomic per-IP rate-limit buckets. Only SHA-256 hashes of source IPs are stored.
CREATE TABLE IF NOT EXISTS api_rate_limits (
  bucket_key TEXT PRIMARY KEY,
  window_start TIMESTAMPTZ NOT NULL,
  request_count INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_api_rate_limits_window ON api_rate_limits(window_start);
