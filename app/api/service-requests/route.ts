import { neon } from "@neondatabase/serverless";
import { NextRequest, NextResponse } from "next/server";
import { consumeSubmissionLimit, getRequestIp } from "@/lib/rate-limit";

export const runtime = "nodejs";

function isValidDateOnly(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export async function POST(request: NextRequest) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 16_000) return NextResponse.json({ error: "The request is too large." }, { status: 413 });

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please submit a valid form." }, { status: 400 });
  }

  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ ok: true });
  }

  const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const category = typeof body.category === "string" ? body.category.trim() : "";
  const serviceArea = typeof body.serviceArea === "string" ? body.serviceArea.trim() : "";
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const details = typeof body.details === "string" ? body.details.trim() : "";
  const preferredDate = typeof body.preferredDate === "string" && body.preferredDate ? body.preferredDate : null;
  const consent = body.consent === "yes";

  if (fullName.length < 2 || fullName.length > 100 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
      !category || category.length > 80 || !serviceArea || serviceArea.length > 120 ||
      title.length < 4 || title.length > 120 || details.length < 20 || details.length > 2500 ||
      !consent || (preferredDate && !isValidDateOnly(preferredDate))) {
    return NextResponse.json({ error: "Please check the required fields and try again." }, { status: 400 });
  }

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    return NextResponse.json({ error: "Requests are temporarily unavailable. Please try again later." }, { status: 503 });
  }

  try {
    const rate = await consumeSubmissionLimit("customer-request", getRequestIp(request.headers), 5);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many requests from this connection. Please wait a minute and try again." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } },
      );
    }
    const sql = neon(connectionString);
    await sql`
      INSERT INTO customer_service_requests
        (customer_name, customer_email, category, service_area, title, details, preferred_date, consented_at)
      VALUES
        (${fullName}, ${email}, ${category}, ${serviceArea}, ${title}, ${details},
         ${preferredDate}, now())
    `;
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Service request could not be saved:", error);
    return NextResponse.json({ error: "Request submissions are not enabled yet. Please try again later." }, { status: 503 });
  }
}
