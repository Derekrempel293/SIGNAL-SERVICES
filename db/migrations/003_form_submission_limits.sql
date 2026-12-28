CREATE TABLE IF NOT EXISTS public.form_submission_limits (
  fingerprint TEXT NOT NULL,
  form_type TEXT NOT NULL CHECK (form_type IN ('provider', 'customer')),
  window_started_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  attempts INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (fingerprint, form_type)
);
