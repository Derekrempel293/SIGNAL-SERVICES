import { neon } from "@neondatabase/serverless";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth/server";
import { readLimitedJson } from "@/lib/read-limited-json";

export const runtime = "nodejs";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== request.nextUrl.origin) {
    return NextResponse.json({ error: "Request origin could not be verified." }, { status: 403 });
  }

  const { data } = await auth.getSession();
  const adminEmail = process.env.SIGNAL_ADMIN_EMAIL?.trim().toLowerCase();
  if (!data?.user?.email || !adminEmail || data.user.email.toLowerCase() !== adminEmail) {
    return NextResponse.json({ error: "Administrator access is required." }, { status: 403 });
  }

  const parsed = await readLimitedJson(request, 2_000);
  if (!parsed.ok || !parsed.value || typeof parsed.value !== "object" || Array.isArray(parsed.value)) {
    return NextResponse.json({ error: "Please submit a valid status update." }, { status: 400 });
  }

  const body = parsed.value as Record<string, unknown>;
  const type = body.type;
  const id = typeof body.id === "string" ? body.id : "";
  const status = body.status;

  if (!UUID_PATTERN.test(id)) {
    return NextResponse.json({ error: "Invalid submission identifier." }, { status: 400 });
  }

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) return NextResponse.json({ error: "Database is unavailable." }, { status: 503 });

  try {
    const sql = neon(databaseUrl);
    let rows: unknown[];
    if (type === "provider" && ["reviewing", "approved", "declined"].includes(String(status))) {
      rows = await sql`
        UPDATE public.provider_applications
        SET status = ${String(status)}
        WHERE id = ${id}::uuid
        RETURNING id
      `;
    } else if (type === "customer" && ["reviewing", "matched", "closed", "spam"].includes(String(status))) {
      rows = await sql`
        UPDATE public.customer_service_requests
        SET status = ${String(status)}
        WHERE id = ${id}::uuid
        RETURNING id
      `;
    } else {
      return NextResponse.json({ error: "That status change is not allowed." }, { status: 400 });
    }

    if (!rows.length) return NextResponse.json({ error: "Submission not found." }, { status: 404 });
    return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Admin intake status update failed:", error);
    return NextResponse.json({ error: "The status could not be updated. Please try again." }, { status: 503 });
  }
}
