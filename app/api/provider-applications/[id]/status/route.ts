import { neon } from "@neondatabase/serverless";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth/server";
import { isVerifiedAdmin } from "@/lib/auth/admin";
import { readJsonObject } from "@/lib/read-json-object";

export const runtime = "nodejs";

const allowedStatuses = ["new", "reviewing", "approved", "declined"] as const;

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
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

  const parsed = await readJsonObject(request, 2_000);
  if (!parsed.ok) {
    return NextResponse.json(
      { error: parsed.reason === "too_large" ? "The request is too large." : "Invalid request." },
      { status: parsed.reason === "too_large" ? 413 : 400 },
    );
  }
  const body = parsed.body;
  if (typeof body.status !== "string" || !allowedStatuses.includes(body.status as typeof allowedStatuses[number])) {
    return NextResponse.json({ error: "Choose a valid application status." }, { status: 400 });
  }

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  try {
    const sql = neon(databaseUrl);
    const rows = await sql`UPDATE provider_applications SET status = ${body.status}
      WHERE id = ${id}::uuid RETURNING id::text AS id, status`;
    if (!rows.length) return NextResponse.json({ error: "Application not found." }, { status: 404 });
    return NextResponse.json({ ok: true, application: rows[0] });
  } catch (error) {
    console.error("Provider application status update failed:", error);
    return NextResponse.json({ error: "Could not update application status." }, { status: 503 });
  }
}
