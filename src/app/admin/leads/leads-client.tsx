"use client";

import { Fragment, useMemo, useState } from "react";
import { EmptyTableState, StatusBadge } from "@/components/admin/status-badge";
import { adminButton, adminInput, adminLabel, adminTable } from "@/components/admin/admin-ui";
import { telLink, whatsappLink } from "@/lib/whatsapp";
import { DIETARY_TYPE_LABELS, type DietaryType } from "@/types/subscription";
import { FOLLOW_UP_STATUSES, MAX_FOLLOW_UP_NOTES } from "@/lib/lead-follow-up-status";

export interface LeadRow {
  id: string;
  reference: string;
  planName: string;
  status: string;
  createdAt: string;
  fullName: string;
  phone: string;
  email: string;
  address: string;
  area: string;
  deliveryNotes: string;
  dietNotes: string;
  dietaryType: string;
  allergies: string[];
  followStatus: string;
  followNotes: string;
  contactedAt: string | null;
}

const followLabel = (value: string) => FOLLOW_UP_STATUSES.find((s) => s.value === value)?.label ?? value;

function FollowUpForm({ row, onSaved }: { row: LeadRow; onSaved: (patch: Partial<LeadRow>) => void }) {
  const [status, setStatus] = useState(row.followStatus);
  const [notes, setNotes] = useState(row.followNotes);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);

  const save = async (nextStatus = status) => {
    setBusy(true);
    setNote(null);
    const res = await fetch(`/api/admin/leads/${row.id}/follow-up`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus, notes }),
    }).catch(() => null);
    const json = res ? await res.json().catch(() => ({})) : {};
    setBusy(false);
    if (!res?.ok) return setNote({ ok: false, text: json.error || "Could not save." });
    setStatus(nextStatus);
    onSaved({ followStatus: json.followUp.status, followNotes: json.followUp.notes, contactedAt: json.followUp.contactedAt });
    setNote({ ok: true, text: "Saved." });
  };

  return (
    <div className="space-y-2 sm:col-span-3">
      <p className="text-xs font-semibold text-content-secondary">Follow-up</p>
      <div className="flex flex-wrap items-end gap-3">
        <div className="space-y-1">
          <label htmlFor={`fu-status-${row.id}`} className={adminLabel}>
            Progress
          </label>
          <select id={`fu-status-${row.id}`} value={status} onChange={(e) => setStatus(e.target.value)} className={adminInput}>
            {FOLLOW_UP_STATUSES.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
        {status === "new" && (
          <button type="button" disabled={busy} onClick={() => save("contacted")} className={adminButton("secondary", "sm")}>
            Mark as contacted
          </button>
        )}
      </div>
      <div className="space-y-1">
        <label htmlFor={`fu-notes-${row.id}`} className={adminLabel}>
          Notes (private to staff)
        </label>
        <textarea id={`fu-notes-${row.id}`} rows={3} maxLength={MAX_FOLLOW_UP_NOTES} value={notes} onChange={(e) => setNotes(e.target.value)} className={adminInput} />
      </div>
      <div className="flex items-center gap-3">
        <button type="button" disabled={busy} onClick={() => save()} className={adminButton("primary", "sm")}>
          Save follow-up
        </button>
        {note && (
          <p role={note.ok ? "status" : "alert"} className={`text-xs ${note.ok ? "text-content-secondary" : "font-semibold text-red-700"}`}>
            {note.text}
          </p>
        )}
      </div>
    </div>
  );
}

const PAGE_SIZE = 25;

const STATUS_FILTERS = [
  { value: "all", label: "All statuses" },
  { value: "pending_confirmation", label: "Pending confirmation" },
  { value: "confirmed_active", label: "Active" },
  { value: "paused", label: "Paused" },
  { value: "cancelled", label: "Cancelled" },
];

/** On a phone each lead becomes a stacked card instead of a wide table row. */
const cell = `${adminTable.td} max-md:block max-md:border-0 max-md:px-0 max-md:py-1`;

export function LeadsClient({ rows: initialRows }: { rows: LeadRow[] }) {
  const [rows, setRows] = useState(initialRows);
  const [followFilter, setFollowFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("pending_confirmation");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [openId, setOpenId] = useState<string | null>(null);

  const sorted = useMemo(
    () => [...rows].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [rows]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sorted.filter((r) => {
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (followFilter !== "all" && r.followStatus !== followFilter) return false;
      if (!q) return true;
      return [r.reference, r.fullName, r.phone, r.email, r.area].some((v) => (v ?? "").toLowerCase().includes(q));
    });
  }, [sorted, query, statusFilter, followFilter]);

  const pendingCount = rows.filter((r) => r.status === "pending_confirmation").length;
  const notContacted = rows.filter((r) => r.status === "pending_confirmation" && r.followStatus === "new").length;
  const shown = filtered.slice(0, visible);

  return (
    <div className="space-y-4">
      <p className="text-sm text-content-secondary">
        <strong className="text-content-primary">{pendingCount}</strong> waiting for a follow-up ({notContacted} not contacted yet) · {rows.length} total
      </p>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1 space-y-1.5">
          <label htmlFor="leads-search" className={adminLabel}>
            Search
          </label>
          <input
            id="leads-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisible(PAGE_SIZE);
            }}
            placeholder="Reference, name, phone, email or area"
            className={adminInput}
          />
        </div>
        <div className="space-y-1.5 sm:w-56">
          <label htmlFor="leads-status" className={adminLabel}>
            Status
          </label>
          <select
            id="leads-status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setVisible(PAGE_SIZE);
            }}
            className={adminInput}
          >
            {STATUS_FILTERS.map((f) => (
              <option key={f.value} value={f.value}>
                {f.label}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5 sm:w-56">
          <label htmlFor="leads-follow" className={adminLabel}>
            Follow-up
          </label>
          <select
            id="leads-follow"
            value={followFilter}
            onChange={(e) => {
              setFollowFilter(e.target.value);
              setVisible(PAGE_SIZE);
            }}
            className={adminInput}
          >
            <option value="all">All</option>
            {FOLLOW_UP_STATUSES.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div tabIndex={0} role="region" aria-label="Leads table (scrollable)" className={adminTable.shell}>
        <table className={`${adminTable.table} max-md:block max-md:min-w-0`}>
          <thead className={`${adminTable.head} max-md:sr-only`}>
            <tr>
              <th className={adminTable.th}>Customer</th>
              <th className={adminTable.th}>Contact</th>
              <th className={adminTable.th}>Plan</th>
              <th className={adminTable.th}>Status</th>
              <th className={adminTable.th}>Follow-up</th>
              <th className={adminTable.th}>Received</th>
              <th className={adminTable.th}>
                <span className="sr-only">Details</span>
              </th>
            </tr>
          </thead>
          <tbody className="max-md:block">
            {shown.map((r) => {
              const wa = whatsappLink(r.phone);
              const tel = telLink(r.phone);
              const isOpen = openId === r.id;
              return (
                <Fragment key={r.id}>
                  <tr className={`${adminTable.row} max-md:mb-3 max-md:block max-md:rounded-xl max-md:border max-md:border-line-subtle max-md:p-3`}>
                    <td className={cell}>
                      <div className="font-medium text-content-primary">{r.fullName || "—"}</div>
                      <div className="font-mono text-xs text-content-secondary">{r.reference}</div>
                    </td>
                    <td className={cell}>
                      <div className="flex flex-wrap items-center gap-2">
                        {wa && (
                          <a
                            href={wa}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={adminButton("primary", "sm", "bg-emerald-700 hover:bg-emerald-800")}
                            aria-label={`WhatsApp ${r.fullName}`}
                          >
                            WhatsApp
                          </a>
                        )}
                        {tel && (
                          <a href={tel} className={adminButton("secondary", "sm")} aria-label={`Call ${r.fullName}`}>
                            Call
                          </a>
                        )}
                      </div>
                      <div className="mt-1 text-xs text-content-secondary">
                        {r.phone}
                        {r.email ? (
                          <>
                            {" · "}
                            <a href={`mailto:${r.email}`} className="inline-flex min-h-[24px] items-center hover:underline">
                              {r.email}
                            </a>
                          </>
                        ) : null}
                      </div>
                    </td>
                    <td className={cell}>{r.planName}</td>
                    <td className={cell}>
                      <StatusBadge status={r.status} />
                    </td>
                    <td className={cell}>
                      <div className="text-sm">{followLabel(r.followStatus)}</div>
                      {r.contactedAt && (
                        <div className="text-xs text-content-secondary">
                          {new Date(r.contactedAt).toLocaleDateString("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" })}
                        </div>
                      )}
                    </td>
                    <td className={`${cell} text-content-secondary`}>
                      {new Date(r.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" })}
                    </td>
                    <td className="bg-surface px-4 py-2 text-right shadow-[-8px_0_12px_-10px_rgba(0,0,0,0.25)] md:sticky md:right-0 max-md:block max-md:px-0 max-md:text-left max-md:shadow-none">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`lead-detail-${r.id}`}
                        onClick={() => setOpenId(isOpen ? null : r.id)}
                        className={adminButton("ghost", "sm")}
                      >
                        {isOpen ? "Hide details" : "Details"}
                        <span className="sr-only"> for {r.reference}</span>
                      </button>
                    </td>
                  </tr>
                  {isOpen && (
                    <tr id={`lead-detail-${r.id}`} className="border-b border-line-subtle bg-muted/20 max-md:mb-3 max-md:block max-md:rounded-xl">
                      <td colSpan={7} className="px-4 py-4 max-md:block max-md:px-3">
                        <dl className="grid gap-3 whitespace-normal text-sm sm:grid-cols-3">
                          <div className="sm:col-span-2">
                            <dt className="text-xs font-semibold text-content-secondary">Delivery address</dt>
                            <dd>{r.address || "—"}</dd>
                          </div>
                          <div>
                            <dt className="text-xs font-semibold text-content-secondary">Diet</dt>
                            <dd>{r.dietaryType in DIETARY_TYPE_LABELS ? DIETARY_TYPE_LABELS[r.dietaryType as DietaryType] : r.dietaryType || "—"}</dd>
                          </div>
                          <div>
                            <dt className="text-xs font-semibold text-content-secondary">Allergies</dt>
                            <dd>{r.allergies.length ? r.allergies.join(", ") : "None given"}</dd>
                          </div>
                          <div className="sm:col-span-2">
                            <dt className="text-xs font-semibold text-content-secondary">Dietary notes</dt>
                            <dd>{r.dietNotes || "—"}</dd>
                          </div>
                          <div className="sm:col-span-2">
                            <dt className="text-xs font-semibold text-content-secondary">Delivery notes</dt>
                            <dd>{r.deliveryNotes || "—"}</dd>
                          </div>
                          <FollowUpForm row={r} onSaved={(patch) => setRows((all) => all.map((x) => (x.id === r.id ? { ...x, ...patch } : x)))} />
                        </dl>
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
        {rows.length === 0 ? (
          <EmptyTableState
            title="No registrations yet"
            description="New breakfast plan registrations from the subscribe page appear here."
          />
        ) : filtered.length === 0 ? (
          <EmptyTableState title="No leads match" description="Try a different search or status." />
        ) : null}
      </div>

      {filtered.length > visible && (
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs text-content-secondary">
            Showing {shown.length} of {filtered.length}
          </p>
          <button type="button" onClick={() => setVisible((v) => v + PAGE_SIZE)} className={adminButton("secondary")}>
            Show more
          </button>
        </div>
      )}
    </div>
  );
}
