import { neon } from "@neondatabase/serverless";

export type ServiceCategory = { name: string; slug: string; description: string | null };
export type ServiceListing = {
  id: string; title: string; description: string; service_area: string;
  starting_price_cents: number | null; price_unit: string; category_name: string;
  provider_name: string | null; provider_bio: string | null; is_verified: boolean;
};
export type JobListing = {
  id: string; title: string; description: string; category: string; location: string;
  schedule_type: "daily" | "weekly"; start_date: string | null; end_date: string | null;
  pay_amount_cents: number | null; pay_unit: string; openings: number;
  employer_name: string; created_at: string;
};
function getSql() {
  const connectionString = process.env.DATABASE_URL;
  return connectionString ? neon(connectionString) : null;
}
export async function getServiceCategories(): Promise<ServiceCategory[]> {
  const sql = getSql(); if (!sql) return [];
  try { return await sql`SELECT name, slug, description FROM service_categories ORDER BY name ASC` as ServiceCategory[]; }
  catch (error) { console.error("Unable to load service categories from Neon:", error); return []; }
}
export async function getServiceListings(): Promise<ServiceListing[]> {
  const sql = getSql(); if (!sql) return [];
  try {
    return await sql`
      SELECT l.id::text AS id, l.title, l.description, l.service_area, l.starting_price_cents,
        l.price_unit, c.name AS category_name, COALESCE(p.business_name, u.full_name) AS provider_name,
        p.bio AS provider_bio, p.is_verified
      FROM service_listings l JOIN provider_profiles p ON p.id = l.provider_id
      JOIN users u ON u.id = p.user_id JOIN service_categories c ON c.id = l.category_id
      WHERE l.is_active = true AND p.is_active = true
      ORDER BY p.is_verified DESC, l.created_at DESC LIMIT 60
    ` as ServiceListing[];
  } catch (error) { console.error("Unable to load service listings from Neon:", error); return []; }
}
export async function getJobListings(): Promise<JobListing[]> {
  const sql = getSql(); if (!sql) return [];
  try {
    return await sql`
      SELECT id::text AS id, title, description, category, location, schedule_type,
        start_date::text AS start_date, end_date::text AS end_date, pay_amount_cents,
        pay_unit, openings, employer_name, created_at::text AS created_at
      FROM public.job_listings
      WHERE status = 'open' AND payment_status = 'paid'
      ORDER BY created_at DESC LIMIT 100
    ` as JobListing[];
  } catch (error) { console.error("Unable to load job listings from Neon:", error); return []; }
}
