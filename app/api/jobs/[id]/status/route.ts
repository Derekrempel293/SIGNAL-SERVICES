import { neon } from "@neondatabase/serverless";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth/server";
import { readLimitedJson } from "@/lib/read-limited-json";

export const runtime = "nodejs";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== request.nextUrl.origin)
    return NextResponse.json({ error: "Request origin could not be verified." }, { status: 403 });

  const { data } = await auth.getSession();
  if (!data?.user?.email) return NextResponse.json({ error: "Sign in to manage listings." }, { status: 401 });
  const parsed = await readLimitedJson(request, 2_000);
  if (!parsed.ok || !parsed.value || typeof parsed.value !== "object" || Array.isArray(parsed.value))
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const body = parsed.value as { status?: unknown };
  const allowed = ["open", "paused", "filled", "closed"];
  if (typeof body.status !== "string" || !allowed.includes(body.status))
    return NextResponse.json({ error: "Choose a valid listing status." }, { status: 400 });
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  const { id } = await params;
  if (!UUID_PATTERN.test(id))
    return NextResponse.json({ error: "Invalid record identifier." }, { status: 400 });
  try {
    const sql = neon(connectionString);
    const rows = await sql`
      UPDATE public.job_listings
      SET status = ${body.status}, updated_at = now()
      WHERE id = ${id}::uuid
        AND lower(employer_email) = ${data.user.email.toLowerCase()}
        AND payment_status = 'paid'
      RETURNING id
    `;
    if (!rows.length) return NextResponse.json({ error: "Listing not found or payment has not been completed." }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Job status update failed:", error);
    return NextResponse.json({ error: "Could not update this listing." }, { status: 500 });
  }
}
