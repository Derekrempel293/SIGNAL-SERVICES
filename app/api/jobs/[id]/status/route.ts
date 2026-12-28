import { neon } from "@neondatabase/serverless";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth/server";

export const runtime = "nodejs";

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { data } = await auth.getSession();
  if (!data?.user?.email) return NextResponse.json({ error: "Sign in to manage your listings." }, { status: 401 });
  let body: { status?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  const allowed = ["open", "paused", "filled", "closed"];
  if (typeof body.status !== "string" || !allowed.includes(body.status))
    return NextResponse.json({ error: "Choose a valid listing status." }, { status: 400 });
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  const { id } = await params;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) return NextResponse.json({ error: "Invalid ID." }, { status: 400 });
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
