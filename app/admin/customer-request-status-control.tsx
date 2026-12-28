"use client";

import { useState } from "react";

type Status = "new" | "reviewing" | "matched" | "closed" | "spam";

export default function CustomerRequestStatusControl({ id, status }: { id: string; status: Status }) {
  const [current, setCurrent] = useState<Status>(status);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function update(next: Status) {
    setBusy(true); setMessage("");
    try {
      const response = await fetch(`/api/service-requests/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: next }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Update failed.");
      setCurrent(next); setMessage("Saved");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Update failed.");
    } finally { setBusy(false); }
  }

  return <span className="statusControl">
    <select aria-label="Customer request status" value={current} disabled={busy}
      onChange={(event) => update(event.target.value as Status)}>
      <option value="new">New</option>
      <option value="reviewing">Reviewing</option>
      <option value="matched">Matched</option>
      <option value="closed">Closed</option>
      <option value="spam">Spam</option>
    </select>
    <small aria-live="polite">{busy ? "Saving…" : message}</small>
  </span>;
}
