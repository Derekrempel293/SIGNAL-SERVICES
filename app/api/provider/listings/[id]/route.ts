import { neon } from "@neondatabase/serverless";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth/server";
import { readJsonObject } from "@/lib/read-json-object";

export const runtime = "nodejs";

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { data } = await auth.getSession();
  if (!data?.user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  const { id } = await context.params;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
    return NextResponse.json({ error: "Invalid listing ID." }, { status: 400 });
  }
  const parsed = await readJsonObject(request, 8_000);
  if (!parsed.ok) {
    return NextResponse.json(
      { error: parsed.reason === "too_large" ? "The request is too large." : "Invalid request." },
      { status: parsed.reason === "too_large" ? 413 : 400 },
    );
  }
  const body = parsed.body;

  const title = typeof body.title === "string" ? body.title.trim() : null;
  const description = typeof body.description === "string" ? body.description.trim() : null;
  const serviceArea = typeof body.serviceArea === "string" ? body.serviceArea.trim() : null;
  const isActive = typeof body.isActive === "boolean" ? body.isActive : null;
  if (title === null && description === null && serviceArea === null && isActive === null) {
    return NextResponse.json({ error: "No listing changes were provided." }, { status: 400 });
  }
  if ((title !== null && (title.length < 4 || title.length > 120)) ||
      (description !== null && (description.length < 20 || description.length > 2000)) ||
      (serviceArea !== null && (serviceArea.length < 2 || serviceArea.length > 120))) {
    return NextResponse.json({ error: "Check the title, description and service area lengths." }, { status: 400 });
  }

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  try {
    const sql = neon(databaseUrl);
    const rows = await sql`
      UPDATE public.service_listings l
      SET title = COALESCE(${title}, l.title),
        description = COALESCE(${description}, l.description),
        service_area = COALESCE(${serviceArea}, l.service_area),
        is_active = COALESCE(${isActive}, l.is_active),
        updated_at = now()
      FROM public.provider_profiles p
      JOIN public.users u ON u.id = p.user_id
      JOIN neon_auth."user" au ON lower(au.email) = lower(u.email) AND au."emailVerified" = true
      WHERE l.id = ${id}::uuid AND l.provider_id = p.id
        AND lower(au.email) = lower(${data.user.email})
      RETURNING l.id::text AS id, l.title, l.description, l.service_area, l.is_active
    `;
    if (!rows.length) return NextResponse.json({ error: "Listing not found or not owned by this account." }, { status: 404 });
    return NextResponse.json({ ok: true, listing: rows[0] });
  } catch (error) {
    console.error("Provider listing update failed:", error);
    return NextResponse.json({ error: "Could not update the listing." }, { status: 503 });
  }
}
