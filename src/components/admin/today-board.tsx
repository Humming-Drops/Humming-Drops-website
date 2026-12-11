"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toCsv, type OpsSubscription } from "@/lib/admin-ops";
import { whatsappLink } from "@/lib/whatsapp";
import { AdminNotice, AdminSectionHeading, adminButton, adminCard } from "@/components/admin/admin-ui";

type Pending = OpsSubscription & { waitingDays: number };

const firstName = (name: string) => name.trim().split(/\s+/)[0] || "there";

/** wa.me link with the message already written. Staff still press send in WhatsApp. */
function messageLink(phone: string, message: string) {
  const base = whatsappLink(phone);
  return base ? `${base}?text=${encodeURIComponent(message)}` : null;
}

function WhatsAppButton({ phone, message, label }: { phone: string; message: string; label: string }) {
  const href = messageLink(phone, message);
  if (!href) return <span className="text-xs text-content-secondary">No valid phone</span>;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={adminButton("secondary", "sm")}>
      {label}
    </a>
  );
}

export function TodayBoard({
  today,
  isSunday,
  toConfirm,
  pauseEnded,
  deliveries,
  canManage,
}: {
  today: string;
  isSunday: boolean;
  toConfirm: Pending[];
  pauseEnded: OpsSubscription[];
  deliveries: OpsSubscription[];
  canManage: boolean;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const act = async (ids: string[], action: "confirm" | "resume") => {
    setError(null);
    setBusy(ids.join());
    let failed = 0;
    for (const id of ids) {
      const res = await fetch(`/api/admin/subscriptions/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      }).catch(() => null);
      if (!res?.ok) failed += 1;
    }
    setBusy(null);
    if (failed) setError(`${failed} of ${ids.length} could not be updated. Check Subscriptions and try again.`);
    router.refresh();
  };

  const download = () => {
    const rows = [
      ["Reference", "Name", "Phone", "Plan", "Area", "Address", "Diet and allergies", "Delivery notes"],
      ...deliveries.map((d) => [d.reference, d.name, d.phone, d.planName, d.area, d.address, d.diet, d.deliveryNotes]),
    ];
    // BOM so Excel reads the file as UTF-8.
    const url = URL.createObjectURL(new Blob(["\ufeff" + toCsv(rows)], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `deliveries-${today}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const row = "flex flex-col gap-3 border-t border-line-subtle py-3 sm:flex-row sm:items-center sm:justify-between";

  return (
    <div className="space-y-6">
      {error && <AdminNotice tone="error">{error}</AdminNotice>}

      <section className={`${adminCard} p-4 sm:p-6`}>
        <AdminSectionHeading>Waiting for confirmation ({toConfirm.length})</AdminSectionHeading>
        {toConfirm.length === 0 ? (
          <p className="mt-2 text-sm text-content-secondary">Nothing waiting. New registrations show up here.</p>
        ) : (
          <ul className="mt-3">
            {toConfirm.map((s) => (
              <li key={s.id} className={row}>
                <div>
                  <p className="font-semibold text-content-primary">{s.name}</p>
                  <p className={`text-xs ${s.waitingDays >= 2 ? "font-semibold text-red-700" : "text-content-secondary"}`}>
                    {s.planName}
                    {s.area ? `, ${s.area}` : ""}.{" "}
                    {s.waitingDays === 0 ? "Registered today" : `Waiting ${s.waitingDays} ${s.waitingDays === 1 ? "day" : "days"}`}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <WhatsAppButton
                    phone={s.phone}
                    label="Message"
                    message={`Hi ${firstName(s.name)}, this is Humming Drops. Thank you for registering for the ${s.planName} plan (reference ${s.reference}). Can we confirm your delivery address and start date?`}
                  />
                  {canManage && s.status === "pending_confirmation" && (
                    <button type="button" disabled={busy !== null} onClick={() => act([s.id], "confirm")} className={adminButton("primary", "sm")}>
                      {busy === s.id ? "Confirming…" : "Confirm"}
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {pauseEnded.length > 0 && (
        <section className={`${adminCard} p-4 sm:p-6`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <AdminSectionHeading>Pauses that have ended ({pauseEnded.length})</AdminSectionHeading>
            {canManage && (
              <button type="button" disabled={busy !== null} onClick={() => act(pauseEnded.map((s) => s.id), "resume")} className={adminButton("primary", "sm")}>
                {busy ? "Working…" : "Resume all"}
              </button>
            )}
          </div>
          <ul className="mt-3">
            {pauseEnded.map((s) => (
              <li key={s.id} className={row}>
                <p className="text-sm text-content-primary">
                  <span className="font-semibold">{s.name}</span>, pause ended {s.pauseEnd}
                </p>
                <WhatsAppButton
                  phone={s.phone}
                  label="Tell them"
                  message={`Hi ${firstName(s.name)}, your Humming Drops pause has ended and your breakfast deliveries are starting again.`}
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className={`${adminCard} p-4 sm:p-6`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <AdminSectionHeading>Today&apos;s deliveries ({deliveries.length})</AdminSectionHeading>
          {deliveries.length > 0 && (
            <button type="button" onClick={download} className={adminButton("primary", "sm")}>
              Download delivery sheet
            </button>
          )}
        </div>
        {deliveries.length === 0 ? (
          <p className="mt-2 text-sm text-content-secondary">
            {isSunday ? "No deliveries on Sundays." : "No active subscriptions to deliver today."}
          </p>
        ) : (
          <ul className="mt-3">
            {deliveries.map((d) => (
              <li key={d.id} className={row}>
                <div className="min-w-0">
                  <p className="font-semibold text-content-primary">
                    {d.name} <span className="font-normal text-content-secondary">({d.planName})</span>
                  </p>
                  <p className="text-xs text-content-secondary">{d.address || d.area || "No address on file"}</p>
                  {d.diet && <p className="text-xs font-semibold text-amber-800">{d.diet}</p>}
                </div>
                <WhatsAppButton phone={d.phone} label="Message" message={`Hi ${firstName(d.name)}, this is Humming Drops about today's breakfast delivery.`} />
              </li>
            ))}
          </ul>
        )}
        <p className="mt-3 text-xs text-content-secondary">
          Paused members are left off automatically. Manage everyone in{" "}
          <Link href="/admin/subscriptions" className="font-semibold underline">
            Subscriptions
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
