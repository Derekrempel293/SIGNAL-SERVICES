import { neon } from "@neondatabase/serverless";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth/server";
import { isVerifiedNeonEmail } from "@/lib/auth/admin";
import { readJsonObject } from "@/lib/read-json-object";

export const runtime = "nodejs";

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { data } = await auth.getSession();
  if (!data?.user?.email) return NextResponse.json({ error: "Sign in to manage applications." }, { status: 401 });
  let verified = false;
  try {
    verified = await isVerifiedNeonEmail(data.user.email);
  } catch (error) {
    console.error("Account verification check failed:", error);
    return NextResponse.json({ error: "Account verification is temporarily unavailable." }, { status: 503 });
  }
  if (!verified) return NextResponse.json({ error: "Verify your account email before managing listings or applications." }, { status: 403 });
  const parsed = await readJsonObject(request, 2_000);
  if (!parsed.ok) {
    return NextResponse.json(
      { error: parsed.reason === "too_large" ? "The request is too large." : "Invalid request." },
      { status: parsed.reason === "too_large" ? 413 : 400 },
    );
  }
  const body = parsed.body;
  const allowed = ["new", "reviewing", "accepted", "declined"];
  if (typeof body.status !== "string" || !allowed.includes(body.status))
    return NextResponse.json({ error: "Choose a valid application status." }, { status: 400 });
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  const { id } = await params;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) return NextResponse.json({ error: "Invalid ID." }, { status: 400 });
  try {
    const sql = neon(connectionString);
    const rows = await sql`
      UPDATE public.job_applications a
      SET status = ${body.status}
      FROM public.job_listings j
      WHERE a.id = ${id}::uuid AND j.id = a.job_id
        AND lower(j.employer_email) = ${data.user.email.toLowerCase()}
        AND j.payment_status = 'paid'
      RETURNING a.id
    `;
    if (!rows.length) return NextResponse.json({ error: "Application not found for this account." }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Application status update failed:", error);
    return NextResponse.json({ error: "Could not update this application." }, { status: 500 });
  }
}
