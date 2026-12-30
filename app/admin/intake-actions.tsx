"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type IntakeType = "provider" | "customer";
type IntakeStatus = "new" | "reviewing" | "approved" | "declined" | "matched" | "closed" | "spam";

export default function IntakeActions({ id, type, status }: { id: string; type: IntakeType; status: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const options: IntakeStatus[] = type === "provider"
    ? ["reviewing", "approved", "declined"]
    : ["reviewing", "matched", "closed", "spam"];

  async function update(nextStatus: IntakeStatus) {
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/admin/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, type, status: nextStatus }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Update failed.");
      setMessage("Saved");
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Update failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="adminIntakeActions">
      <label className="sr-only" htmlFor={`intake-${type}-${id}`}>Update status</label>
      <select id={`intake-${type}-${id}`} value={status} disabled={busy} onChange={(event) => update(event.target.value as IntakeStatus)}>
        <option value={status}>{status}</option>
        {options.filter((option) => option !== status).map((option) => <option value={option} key={option}>{option}</option>)}
      </select>
      {message ? <small role="status">{message}</small> : null}
    </div>
  );
}
