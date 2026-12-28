import { neon } from "@neondatabase/serverless";

export type ServiceCategory = {
  name: string;
  slug: string;
  description: string | null;
};

export async function getServiceCategories(): Promise<ServiceCategory[]> {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return [];

  try {
    const sql = neon(connectionString);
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
