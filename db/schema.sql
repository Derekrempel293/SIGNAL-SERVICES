-- SIGNAL SERVICES marketplace schema
-- PostgreSQL / Neon. Apply after connecting the Neon database.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  phone TEXT,
  role TEXT NOT NULL DEFAULT 'customer'
    CHECK (role IN ('customer', 'provider', 'admin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS provider_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  business_name TEXT,
  bio TEXT,
  service_area TEXT,
  is_verified BOOLEAN NOT NULL DEFAULT false,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS service_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS service_listings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_id UUID NOT NULL REFERENCES provider_profiles(id) ON DELETE CASCADE,
  category_id UUID NOT NULL REFERENCES service_categories(id),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  service_area TEXT NOT NULL,
  starting_price_cents INTEGER CHECK (starting_price_cents >= 0),
  price_unit TEXT NOT NULL DEFAULT 'quote',
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS service_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID NOT NULL REFERENCES users(id),
  listing_id UUID REFERENCES service_listings(id) ON DELETE SET NULL,
  category_id UUID REFERENCES service_categories(id),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  postal_code TEXT,
  preferred_date DATE,
  status TEXT NOT NULL DEFAULT 'open'
    CHECK (status IN ('open', 'quoted', 'accepted', 'in_progress', 'completed', 'cancelled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS quotes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  request_id UUID NOT NULL REFERENCES service_requests(id) ON DELETE CASCADE,
  provider_id UUID NOT NULL REFERENCES provider_profiles(id),
  amount_cents INTEGER NOT NULL CHECK (amount_cents >= 0),
  message TEXT,
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'accepted', 'declined', 'withdrawn')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  request_id UUID NOT NULL UNIQUE REFERENCES service_requests(id),
  customer_id UUID NOT NULL REFERENCES users(id),
  provider_id UUID NOT NULL REFERENCES provider_profiles(id),
  rating SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_listings_category_area
  ON service_listings(category_id, service_area) WHERE is_active = true;
CREATE INDEX IF NOT EXISTS idx_requests_status_created
  ON service_requests(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_quotes_request
  ON quotes(request_id, created_at DESC);

INSERT INTO service_categories (name, slug, description) VALUES
  ('Home repairs', 'home-repairs', 'Repairs, fixtures and general maintenance'),
  ('Cleaning', 'cleaning', 'Home, office and move-out cleaning'),
  ('Yard & outdoor', 'yard-outdoor', 'Lawn care, seasonal cleanup and snow'),
  ('Moving & delivery', 'moving-delivery', 'Moving help, hauling and local delivery'),
  ('Electrical', 'electrical', 'Qualified electrical service providers'),
  ('Plumbing', 'plumbing', 'Leaks, installations and plumbing repairs'),
  ('Creative & design', 'creative-design', 'Graphic design, illustration and creative projects'),
  ('Technology & digital', 'technology-digital', 'Websites, software help and digital support'),
  ('Writing & translation', 'writing-translation', 'Writing, editing and translation services'),
  ('Marketing & social media', 'marketing-social', 'Content, campaigns and social media support'),
  ('Photography & video', 'photography-video', 'Photography, filming and video editing'),
  ('Music lessons', 'music-lessons', 'Private and group lessons for instruments, voice and music theory'),
  ('Tutoring & education', 'tutoring-education', 'Academic tutoring, languages and practical education'),
  ('Fitness coaching', 'fitness-coaching', 'Personal training and group fitness coaching'),
  ('Dance instruction', 'dance-instruction', 'Private dance lessons, group classes and choreography'),
  ('Meditation & mindfulness', 'meditation-mindfulness', 'Guided meditation and mindfulness instruction'),
  ('Personal coaching', 'personal-coaching', 'Goal setting, accountability and personal development'),
  ('Business & admin', 'business-admin', 'Virtual assistance and business administration support')
ON CONFLICT (slug) DO NOTHING;
