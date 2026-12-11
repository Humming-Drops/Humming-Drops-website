"use client";

import { useCallback, useEffect, useState } from "react";
import { VisualEditor } from "@/components/builder/visual-editor";
import { HistoryList, type HistoryEntry } from "@/components/builder/history-list";
import { SITE_PAGES, type Layout, type SitePageId } from "@/lib/layout";

async function call(url: string, init: RequestInit) {
  const res = await fetch(url, init).catch(() => null);
  if (res?.ok) return {};
  const json = res ? await res.json().catch(() => ({})) : {};
  return { error: (json.error as string) || "Could not reach the server." };
}

export function SitePageEditor({ page, initial, canPublish }: { page: SitePageId; initial: Layout; canPublish: boolean }) {
  const url = `/api/admin/design/${page}`;
  const [history, setHistory] = useState<HistoryEntry[] | null>(null);
  const loadHistory = useCallback(async () => {
    const json = await fetch(url)
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null);
    setHistory(json?.history ?? []);
  }, [url]);
  useEffect(() => {
    void loadHistory();
  }, [loadHistory]);

  return (
    <VisualEditor
      title={`${SITE_PAGES[page].label} page`}
      initial={initial}
      backHref="/admin/content"
      viewHref={SITE_PAGES[page].path}
      previewHref={`/preview/${page}`}
      draftKey={`site:${page}`}
      theme={page === "medcity-smiles" ? "medcity" : undefined}
      canPublish={canPublish}
      onSave={async (layout, publish) => {
        const result = await call(url, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ layout, publish }) });
        void loadHistory();
        return result;
      }}
      panelLabel="History"
      panel={({ restore }) => <HistoryList entries={history} restore={restore} />}
      onReset={() => call(url, { method: "DELETE" })}
    />
  );
}
