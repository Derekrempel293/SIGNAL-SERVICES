import { createNeonAuth } from "@neon/auth/next/server";

/**
 * Create Neon Auth handlers on demand rather than at module load.
 * Next.js evaluates route modules during the build, when runtime secrets
 * are intentionally unavailable in Cloudflare's build environment.
 */
export function getAuthHandlers() {
  const baseUrl = process.env.NEON_AUTH_BASE_URL;
  const secret = process.env.NEON_AUTH_COOKIE_SECRET;

  if (!baseUrl || !secret) {
    throw new Error(
      "Neon Auth is not configured. Set NEON_AUTH_BASE_URL and NEON_AUTH_COOKIE_SECRET in the Worker runtime secrets.",
    );
  }

  return createNeonAuth({
    baseUrl,
    cookies: { secret },
  }).handler();
}
