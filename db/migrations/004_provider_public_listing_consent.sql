-- Explicit opt-in is required before a provider application can become a public directory listing.
ALTER TABLE public.provider_applications
  ADD COLUMN IF NOT EXISTS public_listing_consent BOOLEAN NOT NULL DEFAULT FALSE;
