"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function JobStatusControl({ id, status }: { id: string; status: string }) {
  const [value, setValue] = useState(status);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();
  async function update(next: string) {
    setValue(next); setSaving(true); setMessage("");
    try {
      const response = await fetch(`/api/jobs/${id}/status`, {
        method: "PATCH", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: next })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Update failed.");
      setMessage("Saved"); router.refresh();
    } catch (error) {
      setValue(status); setMessage(error instanceof Error ? error.message : "Update failed.");
    } finally { setSaving(false); }
  }
  return <label className="jobStatusControl"><span className="srOnly">Listing status</span>
    <select value={value} disabled={saving} onChange={event => update(event.target.value)}>
      <option value="open">Open</option><option value="paused">Paused</option>
      <option value="filled">Filled</option><option value="closed">Closed</option>
    </select>{saving ? <small>Saving…</small> : message ? <small role="status">{message}</small> : null}
  </label>;
}
