import { neon } from "@neondatabase/serverless";

/**
 * Admin access requires both the configured admin email and a verified
 * Neon Managed Auth identity. Fail closed if configuration is missing.
 */
export async function isVerifiedAdmin(email: string | undefined) {
  const adminEmail = process.env.SIGNAL_ADMIN_EMAIL?.trim().toLowerCase();
  const normalizedEmail = email?.trim().toLowerCase();
  const databaseUrl = process.env.DATABASE_URL;
  if (!adminEmail || !normalizedEmail || normalizedEmail !== adminEmail || !databaseUrl) {
    return false;
  }

  const sql = neon(databaseUrl);
  const rows = await sql`
    SELECT 1
    FROM neon_auth."user"
    WHERE lower(email) = ${normalizedEmail}
      AND "emailVerified" = true
    LIMIT 1
  `;
  return rows.length > 0;
}
