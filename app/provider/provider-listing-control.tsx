"use client";

import { useState } from "react";

export default function ProviderListingControl({ id, initialTitle, initialDescription, initialArea, initialActive }: {
  id: string; initialTitle: string; initialDescription: string; initialArea: string; initialActive: boolean;
}) {
  const [title, setTitle] = useState(initialTitle);
  const [description, setDescription] = useState(initialDescription);
  const [serviceArea, setServiceArea] = useState(initialArea);
  const [active, setActive] = useState(initialActive);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function update(changes: Record<string, unknown>) {
    setBusy(true); setMessage("");
    try {
      const response = await fetch(`/api/provider/listings/${id}`, {
        method: "PATCH", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(changes),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not update listing.");
      setTitle(result.listing.title);
      setDescription(result.listing.description);
      setServiceArea(result.listing.service_area);
      setActive(result.listing.is_active);
      setMessage("Saved");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not update listing.");
    } finally { setBusy(false); }
  }

  return <div className="providerListingEditor">
    <label>Listing title<input value={title} maxLength={120} onChange={event => setTitle(event.target.value)} /></label>
    <label>Service description<textarea value={description} minLength={20} maxLength={2000} rows={4} onChange={event => setDescription(event.target.value)} /></label>
    <label>Service area<input value={serviceArea} maxLength={120} onChange={event => setServiceArea(event.target.value)} /></label>
    <div className="providerListingActions">
      <button type="button" className="adminPublishButton" disabled={busy}
        onClick={() => update({ title, description, serviceArea })}>{busy ? "Saving…" : "Save changes"}</button>
      <button type="button" className="adminPublishButton" disabled={busy}
        onClick={() => update({ isActive: !active })}>{busy ? "Saving…" : active ? "Pause listing" : "Activate listing"}</button>
    </div>
    <small aria-live="polite">{message || (active ? "Visible in directory" : "Hidden from directory")}</small>
  </div>;
}
