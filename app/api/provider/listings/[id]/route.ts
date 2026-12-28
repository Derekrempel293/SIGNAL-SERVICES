import { neon } from "@neondatabase/serverless";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth/server";

export const runtime = "nodejs";

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { data } = await auth.getSession();
  if (!data?.user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  const { id } = await context.params;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
    return NextResponse.json({ error: "Invalid listing ID." }, { status: 400 });
  }
  let body: { isActive?: unknown };
  try { body = await request.json(); }
  catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  if (typeof body.isActive !== "boolean") return NextResponse.json({ error: "Choose whether the listing should be active." }, { status: 400 });
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  try {
    const sql = neon(databaseUrl);
    const rows = await sql`
      UPDATE public.service_listings l
      SET is_active = ${body.isActive}, updated_at = now()
      FROM public.provider_profiles p
      JOIN public.users u ON u.id = p.user_id
      JOIN neon_auth."user" au ON lower(au.email) = lower(u.email)
      WHERE l.id = ${id}::uuid AND l.provider_id = p.id
        AND lower(au.email) = lower(${data.user.email})
      RETURNING l.id::text AS id, l.is_active
    `;
    if (!rows.length) return NextResponse.json({ error: "Listing not found or not owned by this account." }, { status: 404 });
    return NextResponse.json({ ok: true, listing: rows[0] });
  } catch (error) {
    console.error("Provider listing update failed:", error);
    return NextResponse.json({ error: "Could not update the listing." }, { status: 503 });
  }
}
