"use client";

import { useState } from "react";

export default function ProviderListingControl({ id, initialActive }: { id: string; initialActive: boolean }) {
  const [active, setActive] = useState(initialActive);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  async function toggle() {
    setBusy(true); setMessage("");
    try {
      const response = await fetch(`/api/provider/listings/${id}`, {
        method: "PATCH", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !active }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not update listing.");
      setActive(result.listing.is_active); setMessage("Saved");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not update listing.");
    } finally { setBusy(false); }
  }
  return <span className="statusControl">
    <button type="button" className="adminPublishButton" disabled={busy} onClick={toggle}>
      {busy ? "Saving…" : active ? "Pause listing" : "Activate listing"}
    </button>
    <small aria-live="polite">{message || (active ? "Visible in directory" : "Hidden from directory")}</small>
  </span>;
}
