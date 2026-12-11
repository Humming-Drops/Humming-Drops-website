"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AdminDialog } from "@/components/admin/admin-dialog";
import { adminButton, adminErrorText } from "@/components/admin/admin-ui";

export function PageActions({ id, title, afterDelete }: { id: string; title: string; afterDelete?: string }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const call = async (url: string, method: "POST" | "DELETE") => {
    setBusy(true);
    setError(null);
    const res = await fetch(url, { method }).catch(() => null);
    const json = res ? await res.json().catch(() => ({})) : {};
    setBusy(false);
    if (!res?.ok) {
      setError(json.error || "That didn't work. Try again.");
      return null;
    }
    return json;
  };

  return (
    <>
      <button
        type="button"
        disabled={busy}
        aria-label={`Duplicate ${title}`}
        className={adminButton("secondary", "sm")}
        onClick={async () => {
          const json = await call(`/api/admin/content/${id}/duplicate`, "POST");
          if (json) router.push(`/admin/design/content/${json.page.id}`);
        }}
      >
        Duplicate
      </button>
      <button type="button" disabled={busy} aria-label={`Delete ${title}`} className={adminButton("danger", "sm")} onClick={() => setConfirming(true)}>
        Delete
      </button>
      {error && !confirming && <span role="alert" className={adminErrorText}>{error}</span>}
      <AdminDialog
        open={confirming}
        title="Delete this page?"
        description={<p className="whitespace-normal">&ldquo;{title}&rdquo; and its history will be removed. This cannot be undone.</p>}
        onClose={() => setConfirming(false)}
        footer={
          <>
            <button type="button" className={adminButton("secondary")} onClick={() => setConfirming(false)}>
              Keep it
            </button>
            <button
              type="button"
              disabled={busy}
              className={adminButton("danger")}
              onClick={async () => {
                if (await call(`/api/admin/content/${id}`, "DELETE")) {
                  setConfirming(false);
                  if (afterDelete) window.location.assign(afterDelete);
                  else router.refresh();
                }
              }}
            >
              {busy ? "Deleting…" : "Delete page"}
            </button>
          </>
        }
      >
        {error && <p role="alert" className={adminErrorText}>{error}</p>}
      </AdminDialog>
    </>
  );
}
