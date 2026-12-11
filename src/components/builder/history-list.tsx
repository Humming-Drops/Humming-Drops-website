"use client";

import { adminButton, adminCard } from "@/components/admin/admin-ui";
import type { Layout } from "@/lib/layout";

export interface HistoryEntry {
  id: string;
  label: string;
  who: string | null;
  at: string;
  /** Present when this entry has a version that can be brought back. */
  layout: Layout | null;
}

export function HistoryList({ entries, restore }: { entries: HistoryEntry[] | null; restore: (layout: Layout) => void }) {
  return (
    <div className={`${adminCard} p-4`}>
      <h3 className="!text-base font-semibold text-content-primary">History</h3>
      <p className="mt-1 text-xs text-content-secondary">Restore brings an earlier version into the editor. Nothing changes until you save it.</p>
      {entries === null ? (
        <p className="mt-3 text-xs text-content-secondary">Loading…</p>
      ) : entries.length === 0 ? (
        <p className="mt-3 text-xs text-content-secondary">No changes saved yet.</p>
      ) : (
        <ul className="mt-2 text-xs text-content-secondary">
          {entries.map((entry) => (
            <li key={entry.id} className="flex items-center justify-between gap-3 border-t border-line-subtle py-2">
              <span>
                {entry.label} by {entry.who ?? "system"}, {new Date(entry.at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}
              </span>
              {entry.layout && (
                <button type="button" onClick={() => restore(entry.layout!)} className={adminButton("secondary", "sm")}>
                  Restore
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
