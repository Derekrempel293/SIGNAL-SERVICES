import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const requiredEnvironment = [
  "DATABASE_URL",
  "NEON_AUTH_BASE_URL",
  "NEON_AUTH_COOKIE_SECRET",
  "SIGNAL_ADMIN_EMAIL",
  "STRIPE_SECRET_KEY",
  "STRIPE_WEBHOOK_SECRET",
  "NEXT_PUBLIC_SITE_URL",
] as const;

export async function GET() {
  const missingConfiguration = requiredEnvironment.some((key) => !process.env[key]?.trim());
  const databaseUrl = process.env.DATABASE_URL;

  if (missingConfiguration || !databaseUrl) {
    return NextResponse.json(
      { status: "not_ready", service: "stone-and-signal" },
      { status: 503, headers: { "Cache-Control": "no-store, max-age=0" } },
    );
  }

  try {
    const sql = neon(databaseUrl);
    await sql`SELECT 1`;
    return NextResponse.json(
      { status: "ready", service: "stone-and-signal" },
      { status: 200, headers: { "Cache-Control": "no-store, max-age=0" } },
    );
  } catch (error) {
    console.error("Marketplace readiness check failed:", error);
    return NextResponse.json(
      { status: "not_ready", service: "stone-and-signal" },
      { status: 503, headers: { "Cache-Control": "no-store, max-age=0" } },
    );
  }
}
