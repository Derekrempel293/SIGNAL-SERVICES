import { neon } from "@neondatabase/serverless";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id))
    return NextResponse.json({ error: "Job not found." }, { status: 404 });

  const connection = process.env.DATABASE_URL;
  if (!connection)
    return NextResponse.json({ error: "Job details are temporarily unavailable." }, { status: 503 });

  try {
    const sql = neon(connection);
    const rows = await sql`
      SELECT id::text AS id, title, description, category, location, schedule_type,
        start_date::text AS start_date, end_date::text AS end_date,
        pay_amount_cents, pay_unit, openings, employer_name
      FROM public.job_listings
      WHERE id = ${id}::uuid AND status = 'open' AND payment_status = 'paid'
      LIMIT 1
    `;
    if (!rows.length)
      return NextResponse.json({ error: "This job is no longer available." }, { status: 404 });
    return NextResponse.json(
      { job: rows[0] },
      { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } },
    );
  } catch (error) {
    console.error("Unable to load job details:", error);
    return NextResponse.json({ error: "Job details are temporarily unavailable." }, { status: 503 });
  }
}
