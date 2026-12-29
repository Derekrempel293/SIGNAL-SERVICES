"use client";

import { useState } from "react";

export default function PublishProviderProfileButton({ id, approved, consented, existing }: {
  id: string; approved: boolean; consented: boolean; existing: boolean;
}) {
  const [published, setPublished] = useState(existing);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function publish() {
    setBusy(true); setMessage("");
    try {
      const response = await fetch(`/api/provider-applications/${id}/publish`, { method: "POST" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not publish profile.");
      setPublished(true);
      setMessage(result.listingCreated ? "Profile and service listing published" : "Profile ready; listing already exists");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not publish profile.");
    } finally { setBusy(false); }
  }

  return <span className="statusControl">
    <button type="button" className="adminPublishButton" disabled={!approved || !consented || busy}
      onClick={publish}>{busy ? "Publishing…" : published ? "Update profile" : "Publish profile"}</button>
    <small aria-live="polite">{message || (published ? "Profile exists" : !consented ? "Public consent required" : !approved ? "Approval required" : "Ready when applicant has an account")}</small>
  </span>;
}
