import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { neon } from "@neondatabase/serverless";
import JobApplicationForm from "./application-form";

export const metadata: Metadata = {
  title: "Apply for a Winnipeg Job | STONE & SIGNAL",
  description: "Submit your application directly to a Winnipeg employer through STONE & SIGNAL.",
  robots: { index: false, follow: false },
};

export default async function ApplyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) notFound();
  const connection = process.env.DATABASE_URL;
  if (!connection) notFound();

  const sql = neon(connection);
  const rows = await sql`
    SELECT id::text AS id, title, employer_name, location, schedule_type,
      pay_amount_cents, pay_unit
    FROM public.job_listings
    WHERE id = ${id}::uuid AND status = 'open'
    LIMIT 1
  `;
  if (!rows.length) notFound();

  return <JobApplicationForm job={rows[0]} />;
}
