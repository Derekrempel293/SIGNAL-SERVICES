import { neon } from "@neondatabase/serverless";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth/server";
import { isVerifiedAdmin } from "@/lib/auth/admin";

export const runtime = "nodejs";

export async function POST(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { data } = await auth.getSession();
  if (!data?.user?.email) {
    return NextResponse.json({ error: "Not authorized." }, { status: 403 });
  }
  let authorized = false;
  try {
    authorized = await isVerifiedAdmin(data.user.email);
  } catch (error) {
    console.error("Admin identity verification failed:", error);
    return NextResponse.json({ error: "Admin verification unavailable." }, { status: 503 });
  }
  if (!authorized) return NextResponse.json({ error: "Not authorized." }, { status: 403 });

  const { id } = await context.params;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
    return NextResponse.json({ error: "Invalid application ID." }, { status: 400 });
  }

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) return NextResponse.json({ error: "Database unavailable." }, { status: 503 });

  try {
    const sql = neon(databaseUrl);
    const eligible = await sql`
      SELECT a.id::text AS id, a.status, a.public_listing_consent,
        u.id::text AS user_id, c.id::text AS category_id,
        COALESCE(NULLIF(a.business_name, ''), a.category || ' services') AS listing_title
      FROM public.provider_applications a
      LEFT JOIN neon_auth."user" u ON lower(u.email) = lower(a.email) AND u."emailVerified" = true
      LEFT JOIN public.service_categories c ON
        (lower(c.name) = lower(a.category) OR
         (a.category ILIKE '%mobility%' AND c.slug = 'moving-delivery'))
      WHERE a.id = ${id}::uuid
      LIMIT 1
    `;
    if (!eligible.length) return NextResponse.json({ error: "Application not found." }, { status: 404 });
    const application = eligible[0];
    if (application.status !== "approved") {
      return NextResponse.json({ error: "Approve the application before publishing a profile." }, { status: 409 });
    }
    if (application.public_listing_consent !== true) {
      return NextResponse.json({ error: "The applicant has not opted in to public directory display. Ask them to submit the updated consent first." }, { status: 409 });
    }
    if (!application.user_id) {
      return NextResponse.json({ error: "The applicant must create a STONE & SIGNAL account using the same email address before a provider profile can be linked." }, { status: 409 });
    }
    if (!application.category_id) {
      return NextResponse.json({ error: "This application category is not yet mapped to a public service category. Add the matching category before publishing." }, { status: 409 });
    }

    const result = await sql`
      WITH application AS (
        SELECT * FROM public.provider_applications WHERE id = ${id}::uuid AND status = 'approved' AND public_listing_consent = true
      ),
      member AS (
        SELECT u.email, u.name, a.full_name
        FROM neon_auth."user" u JOIN application a ON lower(u.email) = lower(a.email) AND u."emailVerified" = true
      ),
      app_user AS (
        INSERT INTO public.users (email, full_name, role)
        SELECT m.email, COALESCE(NULLIF(a.full_name, ''), m.name), 'provider'
        FROM member m CROSS JOIN application a
        ON CONFLICT (email) DO UPDATE SET
          full_name = EXCLUDED.full_name,
          role = CASE WHEN public.users.role = 'admin' THEN 'admin' ELSE 'provider' END,
          updated_at = now()
        RETURNING id
      ),
      category AS (
        SELECT c.id FROM public.service_categories c JOIN application a ON
          lower(c.name) = lower(a.category) OR (a.category ILIKE '%mobility%' AND c.slug = 'moving-delivery')
        LIMIT 1
      ),
      profile AS (
        INSERT INTO public.provider_profiles (user_id, business_name, bio, service_area, is_verified, is_active)
        SELECT m.id, NULLIF(a.business_name, ''), a.details, a.service_area, false, true
        FROM app_user m CROSS JOIN application a
        ON CONFLICT (user_id) DO UPDATE SET
          business_name = EXCLUDED.business_name,
          bio = EXCLUDED.bio,
          service_area = EXCLUDED.service_area,
          is_active = true
        RETURNING id
      ),
      listing AS (
        INSERT INTO public.service_listings
          (provider_id, category_id, title, description, service_area, starting_price_cents, price_unit, is_active)
        SELECT p.id, c.id, COALESCE(NULLIF(a.business_name, ''), a.category || ' services'),
          a.details, a.service_area, NULL, 'quote', true
        FROM profile p CROSS JOIN application a CROSS JOIN category c
        WHERE NOT EXISTS (
          SELECT 1 FROM public.service_listings existing
          WHERE existing.provider_id = p.id AND existing.category_id = c.id
            AND existing.title = COALESCE(NULLIF(a.business_name, ''), a.category || ' services')
        )
        RETURNING id
      )
      SELECT p.id::text AS profile_id, (SELECT count(*)::int FROM listing) AS listings_created
      FROM profile p
    `;
    if (!result.length) return NextResponse.json({ error: "Profile could not be created. Confirm the application, account and category are still eligible." }, { status: 409 });
    return NextResponse.json({ ok: true, profileId: result[0].profile_id, listingCreated: Number(result[0].listings_created) > 0 });
  } catch (error) {
    console.error("Provider profile publishing failed:", error);
    return NextResponse.json({ error: "Could not publish the provider profile." }, { status: 503 });
  }
}
