import { neon } from "@neondatabase/serverless";
import { NextRequest, NextResponse } from "next/server";
import { consumeSubmissionLimit, getRequestIp } from "@/lib/rate-limit";
import { readJsonObject } from "@/lib/read-json-object";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const parsed = await readJsonObject(request);
  if (!parsed.ok) {
    return NextResponse.json(
      { error: parsed.reason === "too_large" ? "The application is too large." : "Please submit a valid form." },
      { status: parsed.reason === "too_large" ? 413 : 400 },
    );
  }
  const body = parsed.body;

  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ ok: true });
  }

  const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const businessName = typeof body.businessName === "string" ? body.businessName.trim() : "";
  const category = typeof body.category === "string" ? body.category.trim() : "";
  const serviceArea = typeof body.serviceArea === "string" ? body.serviceArea.trim() : "";
  const details = typeof body.details === "string" ? body.details.trim() : "";
  const consent = body.consent === "yes";
  const publicListingConsent = body.publicListingConsent === "yes";

  if (fullName.length < 2 || fullName.length > 100 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
      businessName.length > 120 || !category || category.length > 80 ||
      !serviceArea || serviceArea.length > 120 ||
      details.length < 20 || details.length > 2000 || !consent) {
    return NextResponse.json({ error: "Please check the required fields and try again." }, { status: 400 });
  }

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    return NextResponse.json({ error: "Applications are temporarily unavailable. Please try again later." }, { status: 503 });
  }

  try {
    const rate = await consumeSubmissionLimit("provider-application", getRequestIp(request.headers), 3);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many applications from this connection. Please wait a minute and try again." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } },
      );
    }
    const sql = neon(connectionString);
    await sql`
      INSERT INTO provider_applications
        (full_name, email, business_name, category, service_area, details, public_listing_consent, consented_at)
      VALUES
        (${fullName}, ${email}, ${businessName || null}, ${category}, ${serviceArea}, ${details}, ${publicListingConsent}, now())
    `;
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Provider application could not be saved:", error);
    return NextResponse.json({ error: "Applications are not enabled yet. Please try again later." }, { status: 503 });
  }
}
