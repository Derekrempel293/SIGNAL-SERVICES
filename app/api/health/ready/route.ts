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
    const schemaCheck = await sql`
      SELECT count(*)::int AS missing_tables
      FROM unnest(ARRAY[
        'public.job_listings',
        'public.job_applications',
        'public.provider_applications',
        'public.customer_service_requests',
        'public.api_rate_limits',
        'public.users',
        'public.provider_profiles',
        'public.service_categories',
        'public.service_listings',
        'public.service_requests',
        'public.quotes',
        'public.reviews',
        'public.stripe_webhook_events',
        'neon_auth."user"'
      ]::text[]) AS required(table_name)
      WHERE to_regclass(required.table_name) IS NULL
    `;
    if (Number(schemaCheck[0]?.missing_tables ?? 1) !== 0) {
      return NextResponse.json(
        { status: "not_ready", service: "stone-and-signal", reason: "database_schema_incomplete" },
        { status: 503, headers: { "Cache-Control": "no-store, max-age=0" } },
      );
    }

    const columnCheck = await sql`
      SELECT count(*)::int AS missing_columns
      FROM (VALUES
        ('public', 'job_listings', 'payment_status'),
        ('public', 'job_listings', 'stripe_checkout_session_id'),
        ('public', 'job_listings', 'stripe_payment_intent_id'),
        ('public', 'provider_applications', 'public_listing_consent'),
        ('public', 'stripe_webhook_events', 'event_id'),
        ('public', 'stripe_webhook_events', 'event_type'),
        ('public', 'stripe_webhook_events', 'processed_at'),
        ('neon_auth', 'user', 'email'),
        ('neon_auth', 'user', 'emailVerified')
      ) AS required(table_schema, table_name, column_name)
      WHERE NOT EXISTS (
        SELECT 1 FROM information_schema.columns actual
        WHERE actual.table_schema = required.table_schema
          AND actual.table_name = required.table_name
          AND actual.column_name = required.column_name
      )
    `;
    if (Number(columnCheck[0]?.missing_columns ?? 1) !== 0) {
      return NextResponse.json(
        { status: "not_ready", service: "stone-and-signal", reason: "database_schema_incomplete" },
        { status: 503, headers: { "Cache-Control": "no-store, max-age=0" } },
      );
    }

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
