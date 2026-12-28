import { neon } from "@neondatabase/serverless";

export type ServiceCategory = {
  name: string;
  slug: string;
  description: string | null;
};

export type ServiceListing = {
  id: string;
  title: string;
  description: string;
  service_area: string;
  starting_price_cents: number | null;
  price_unit: string;
  category_name: string;
  provider_name: string | null;
  provider_bio: string | null;
  is_verified: boolean;
};

function getSql() {
  const connectionString = process.env.DATABASE_URL;
  return connectionString ? neon(connectionString) : null;
}

export async function getServiceCategories(): Promise<ServiceCategory[]> {
  const sql = getSql();
  if (!sql) return [];
  try {
    const rows = await sql`
      SELECT name, slug, description
      FROM service_categories
      ORDER BY name ASC
    `;
    return rows as ServiceCategory[];
  } catch (error) {
    console.error("Unable to load service categories from Neon:", error);
    return [];
  }
}

export async function getServiceListings(): Promise<ServiceListing[]> {
  const sql = getSql();
  if (!sql) return [];
  try {
    const rows = await sql`
      SELECT
        l.id::text AS id,
        l.title,
        l.description,
        l.service_area,
        l.starting_price_cents,
        l.price_unit,
        c.name AS category_name,
        COALESCE(p.business_name, u.full_name) AS provider_name,
        p.bio AS provider_bio,
        p.is_verified
      FROM service_listings l
      JOIN provider_profiles p ON p.id = l.provider_id
      JOIN users u ON u.id = p.user_id
      JOIN service_categories c ON c.id = l.category_id
      WHERE l.is_active = true AND p.is_active = true
      ORDER BY p.is_verified DESC, l.created_at DESC
      LIMIT 60
    `;
    return rows as ServiceListing[];
  } catch (error) {
    console.error("Unable to load service listings from Neon:", error);
    return [];
  }
}
