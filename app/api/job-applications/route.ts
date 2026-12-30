import { neon } from "@neondatabase/serverless";
import { NextRequest, NextResponse } from "next/server";
import { consumeSubmissionLimit, getRequestIp } from "@/lib/rate-limit";
import { readLimitedJson } from "@/lib/read-limited-json";

export const runtime = "nodejs";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== request.nextUrl.origin) {
    return NextResponse.json({ error: "Request origin could not be verified." }, { status: 403 });
  }

  const parsed = await readLimitedJson(request, 8_000);
  if (!parsed.ok) {
    const tooLarge = parsed.reason === "too_large";
    return NextResponse.json(
      { error: tooLarge ? "The application is too large." : "Invalid submission." },
      { status: tooLarge ? 413 : 400 },
    );
  }
  if (!parsed.value || typeof parsed.value !== "object" || Array.isArray(parsed.value))
    return NextResponse.json({ error: "Invalid submission." }, { status: 400 });

  const body = parsed.value as Record<string, unknown>;
  const value = (key: string, max: number) =>
    typeof body[key] === "string" ? (body[key] as string).trim().slice(0, max) : "";

  const jobId = value("jobId", 36);
  const name = value("name", 120);
  const email = value("email", 254).toLowerCase();
  const phone = value("phone", 40);
  const message = value("message", 2000);

  if (value("website", 200)) return NextResponse.json({ ok: true });
  if (!UUID_PATTERN.test(jobId) || name.length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      message.length < 10 || body.consent !== "yes")
    return NextResponse.json({ error: "Please complete the required fields." }, { status: 400 });

  const connection = process.env.DATABASE_URL;
  if (!connection)
    return NextResponse.json({ error: "Applications are temporarily unavailable." }, { status: 503 });

  try {
    const limit = await consumeSubmissionLimit("job-application", getRequestIp(request.headers), 3);
    if (!limit.allowed)
      return NextResponse.json(
        { error: "Too many applications. Please try again shortly." },
        { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
      );

    const sql = neon(connection);
    const rows = await sql`
      INSERT INTO public.job_applications(job_id, applicant_name, applicant_email, applicant_phone, message)
      SELECT id, ${name}, ${email}, ${phone || null}, ${message}
      FROM public.job_listings
      WHERE id = ${jobId}::uuid AND status = 'open' AND payment_status = 'paid'
      ON CONFLICT(job_id, applicant_email) DO NOTHING
      RETURNING id
    `;

    if (!rows.length)
      return NextResponse.json(
        { error: "This job is closed, unavailable or you have already applied." },
        { status: 409 },
      );

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Job application failed:", error);
    return NextResponse.json(
      { error: "We couldn't submit your application. Please try again." },
      { status: 503 },
    );
  }
}
