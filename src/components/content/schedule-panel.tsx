"use client";

import { useState } from "react";
import { AdminNotice, AdminSectionHeading, adminButton, adminCard, adminInput, adminLabel } from "@/components/admin/admin-ui";

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
/** Stored time to the value a datetime-local input shows, in Indian time. */
const toInput = (iso: string | null) => (iso ? new Date(Date.parse(iso) + IST_OFFSET_MS).toISOString().slice(0, 16) : "");
const fromInput = (value: string) => (value ? `${value}:00+05:30` : null);

export function SchedulePanel({
  pageId,
  publishAt,
  unpublishAt,
  onSaved,
}: {
  pageId: string;
  publishAt: string | null;
  unpublishAt: string | null;
  onSaved: (page: { publishAt: string | null; unpublishAt: string | null }) => void;
}) {
  const [from, setFrom] = useState(toInput(publishAt));
  const [until, setUntil] = useState(toInput(unpublishAt));
  const [message, setMessage] = useState<{ tone: "success" | "error"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const save = async () => {
    setBusy(true);
    setMessage(null);
    const res = await fetch(`/api/admin/content/${pageId}/schedule`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ publishAt: fromInput(from), unpublishAt: fromInput(until) }),
    }).catch(() => null);
    const json = res ? await res.json().catch(() => ({})) : {};
    setBusy(false);
    if (!res?.ok) {
      setMessage({ tone: "error", text: json.error || "Could not save the schedule." });
      return;
    }
    onSaved({ publishAt: json.page.publishAt, unpublishAt: json.page.unpublishAt });
    setMessage({ tone: "success", text: "Schedule saved. The page must also be published to show." });
  };

  return (
    <div className={`${adminCard} space-y-3 p-4 sm:p-5`}>
      <AdminSectionHeading>Schedule</AdminSectionHeading>
      <p className="text-xs text-content-secondary">Optional. Indian time. Leave empty to show as soon as it is published, with no end.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className={adminLabel}>
          Show from
          <input type="datetime-local" value={from} onChange={(e) => setFrom(e.target.value)} className={`${adminInput} mt-1.5`} />
        </label>
        <label className={adminLabel}>
          Hide after
          <input type="datetime-local" value={until} onChange={(e) => setUntil(e.target.value)} className={`${adminInput} mt-1.5`} />
        </label>
      </div>
      {message && <AdminNotice tone={message.tone}>{message.text}</AdminNotice>}
      <button type="button" onClick={save} disabled={busy} className={adminButton("secondary")}>
        {busy ? "Saving…" : "Save schedule"}
      </button>
    </div>
  );
}
