import { createHash } from "node:crypto";
import { neon } from "@neondatabase/serverless";

export async function consumeSubmissionLimit(
  endpoint: "customer-request" | "provider-application" | "job-posting" | "job-application",
  sourceIp: string,
  limit: number,
) {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("Rate limit database is unavailable.");

  const minute = Math.floor(Date.now() / 60_000);
  const bucket = createHash("sha256").update(`${endpoint}:${sourceIp}`).digest("hex");
  const sql = neon(connectionString);

  // Prune expired buckets once per hour, on the first minute of the hour.
  // The indexed timestamp keeps this cleanup bounded to stale rows.
  if (minute % 60 === 0) {
    await sql`
      DELETE FROM api_rate_limits
      WHERE window_start < now() - interval '24 hours'
    `;
  }

  const rows = await sql`
    INSERT INTO api_rate_limits (bucket_key, window_start, request_count)
    VALUES (${bucket}, to_timestamp(${minute} * 60), 1)
    ON CONFLICT (bucket_key) DO UPDATE SET
      request_count = CASE
        WHEN api_rate_limits.window_start < EXCLUDED.window_start THEN 1
        ELSE api_rate_limits.request_count + 1
      END,
      window_start = EXCLUDED.window_start
    RETURNING request_count
  `;
  const count = Number(rows[0]?.request_count ?? limit + 1);
  return {
    allowed: count <= limit,
    retryAfterSeconds: 60 - (Math.floor(Date.now() / 1000) % 60),
  };
}

export function getRequestIp(headers: Headers) {
  // Prefer Cloudflare's authoritative client IP when running on Workers.
  const cloudflare = headers.get("cf-connecting-ip")?.trim();
  if (cloudflare) return cloudflare;
  const direct = headers.get("x-real-ip")?.trim();
  if (direct) return direct;
  const forwarded = headers.get("x-forwarded-for")?.split(",").at(-1)?.trim();
  return forwarded || "unknown";
}
