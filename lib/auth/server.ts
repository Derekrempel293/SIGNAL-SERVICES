"use server";

import { createNeonAuth } from "@neon/auth/next/server";

const baseUrl = process.env.NEON_AUTH_BASE_URL;
const cookieSecret = process.env.NEON_AUTH_COOKIE_SECRET;

const unavailable = async () =>
  new Response(JSON.stringify({ error: "Account authentication is not configured yet." }), {
    status: 503,
    headers: { "Content-Type": "application/json" },
  });

export const auth = baseUrl && cookieSecret
  ? createNeonAuth({
      baseUrl,
      cookies: { secret: cookieSecret },
    })
  : ({
      getSession: async () => ({ data: null }),
      handler: () => ({
        GET: unavailable,
        POST: unavailable,
        PUT: unavailable,
        PATCH: unavailable,
        DELETE: unavailable,
      }),
    } as unknown as ReturnType<typeof createNeonAuth>);
