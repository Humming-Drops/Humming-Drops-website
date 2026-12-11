"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { VisualEditor } from "@/components/builder/visual-editor";
import { HistoryList, type HistoryEntry } from "@/components/builder/history-list";
import { PageActions } from "@/components/content/page-actions";
import { ImageInput } from "@/components/content/image-input";
import { SchedulePanel } from "@/components/content/schedule-panel";
import { adminButton, adminCard, adminErrorText, adminInput, adminLabel } from "@/components/admin/admin-ui";
import { layoutError, type Layout } from "@/lib/layout";
import { PAGE_KINDS, toLayout, type PageKind } from "@/lib/page-kinds";

export interface PageDetails {
  title: string;
  slug: string;
  seoTitle: string;
  seoDescription: string;
  seoImage: string;
  kind: PageKind;
  summary: string;
  date: string;
  time: string;
  place: string;
}

interface Log {
  id: string;
  action: string;
  actorEmail: string | null;
  createdAt: string;
  snapshot: { data?: Record<string, unknown> } | null;
}

export function ContentPageEditor(props: {
  id: string;
  templateSlug: string;
  live: boolean;
  canPublish: boolean;
  publishAt: string | null;
  unpublishAt: string | null;
  reviewRequestedAt: string | null;
  details: PageDetails;
  initial: Layout;
}) {
  const { id, canPublish } = props;
  const [reviewAt, setReviewAt] = useState(props.reviewRequestedAt);
  const [templateName, setTemplateName] = useState("");
  const [templateNote, setTemplateNote] = useState<string | null>(null);
  const currentLayout = useRef<Layout>(props.initial);
  const [live, setLive] = useState(props.live);
  const [details, setDetails] = useState(props.details);
  const [saved, setSaved] = useState(props.details);
  const [schedule, setSchedule] = useState({ publishAt: props.publishAt, unpublishAt: props.unpublishAt });
  const [history, setHistory] = useState<HistoryEntry[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadHistory = useCallback(async () => {
    const json = await fetch(`/api/admin/content/${id}`)
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null);
    setHistory(
      ((json?.auditLogs ?? []) as Log[]).map((log) => {
        const data = log.snapshot?.data;
        // Versions saved with an old template are converted so they can still be restored.
        const layout = data ? ((data.layout as Layout | undefined) ?? toLayout(props.templateSlug, data)) : null;
        return { id: log.id, label: log.action, who: log.actorEmail, at: log.createdAt, layout: layout && !layoutError(layout) ? layout : null };
      })
    );
  }, [id, props.templateSlug]);

  useEffect(() => {
    void loadHistory();
  }, [loadHistory]);

  const failure = async (res: Response | null) => {
    const json = res ? await res.json().catch(() => ({})) : {};
    return { error: (json.details?.[0]?.message as string) || (json.error as string) || "Could not reach the server." };
  };

  const save = async (layout: Layout, publish: boolean) => {
    const { title, slug: address, ...data } = details;
    currentLayout.current = layout;
    const res = await fetch(`/api/admin/content/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, slug: address, data: { ...data, layout } }),
    }).catch(() => null);
    if (!res?.ok) return failure(res);
    setSaved(details);
    if (publish && !live) {
      const published = await fetch(`/api/admin/content/${id}/publish`, { method: "POST" }).catch(() => null);
      if (!published?.ok) return failure(published);
      setLive(true);
    }
    void loadHistory();
    return {};
  };

  const unpublish = async () => {
    setError(null);
    const res = await fetch(`/api/admin/content/${id}/unpublish`, { method: "POST" }).catch(() => null);
    if (!res?.ok) return setError((await failure(res)).error);
    setLive(false);
    void loadHistory();
  };

  const askReview = async () => {
    setError(null);
    const res = await fetch(`/api/admin/content/${id}/review`, { method: "POST" }).catch(() => null);
    if (!res?.ok) return setError((await failure(res)).error);
    setReviewAt(new Date().toISOString());
  };

  const saveTemplate = async () => {
    setTemplateNote(null);
    const res = await fetch("/api/admin/layouts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: templateName, layout: currentLayout.current }),
    }).catch(() => null);
    if (!res?.ok) return setTemplateNote((await failure(res)).error);
    setTemplateName("");
    setTemplateNote("Saved. Choose it when you create a new page.");
  };

  const field = (key: Exclude<keyof PageDetails, "kind" | "seoImage">, label: string, max: number) => (
    <label className={`${adminLabel} block`}>
      {label}
      <input maxLength={max} value={details[key]} onChange={(e) => setDetails({ ...details, [key]: e.target.value })} className={`${adminInput} mt-1.5`} />
    </label>
  );

  return (
    <VisualEditor
      title={`${saved.title} (${live ? "Published" : "Draft"})`}
      initial={props.initial}
      backHref="/admin/content"
      viewHref={live ? `/content/${saved.slug}` : undefined}
      previewHref={`/preview/content/${id}`}
      draftKey={`page:${id}`}
      canPublish={canPublish}
      // A live page has no separate draft: saving it changes what visitors see.
      canSaveDraft={!live}
      onSave={save}
      extraDirty={JSON.stringify(details) !== JSON.stringify(saved)}
      panelLabel="Page settings"
      panel={({ restore }) => (
        <>
          <div className={`${adminCard} space-y-3 p-4`}>
            {field("title", "Page name", 150)}
            <label className={`${adminLabel} block`}>
              Page type
              <select value={details.kind} onChange={(e) => setDetails({ ...details, kind: e.target.value as PageKind })} className={`${adminInput} mt-1.5`}>
                {Object.entries(PAGE_KINDS).map(([key, k]) => (
                  <option key={key} value={key}>
                    {k.label}
                  </option>
                ))}
              </select>
            </label>
            <p className="text-xs text-content-secondary">{PAGE_KINDS[details.kind].where}</p>
            {field("summary", "Short summary for the Journal (optional)", 200)}
            {details.kind === "event" && (
              <>
                {field("date", "Date", 60)}
                {field("time", "Time", 60)}
                {field("place", "Place", 120)}
                <p className="text-xs text-content-secondary">Date, time and place appear below your page content once published.</p>
              </>
            )}
            <label className={`${adminLabel} block`}>
              Web address (/content/…)
              <input
                maxLength={80}
                value={details.slug}
                onChange={(e) => setDetails({ ...details, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-") })}
                className={`${adminInput} mt-1.5 font-mono`}
              />
            </label>
            <p className="text-xs text-content-secondary">
              Changing the address keeps the old link working. Press {live ? "Publish" : "Save draft or Publish"} to keep changes here.
            </p>
          </div>

          <div className={`${adminCard} space-y-3 p-4`}>
            <h3 className="!text-base font-semibold text-content-primary">Search and sharing</h3>
            {field("seoTitle", "Title in search results (up to 70 letters)", 70)}
            <label className={`${adminLabel} block`}>
              Description in search results (up to 160 letters)
              <textarea
                maxLength={160}
                rows={3}
                value={details.seoDescription}
                onChange={(e) => setDetails({ ...details, seoDescription: e.target.value })}
                className={`${adminInput} mt-1.5`}
              />
            </label>
            <div>
              <p className={adminLabel}>Picture shown when the page is shared</p>
              <div className="mt-1.5">
                <ImageInput id="seo-image" value={details.seoImage} onChange={(url) => setDetails({ ...details, seoImage: url })} />
              </div>
            </div>
          </div>

          {!canPublish && (
            <div className={`${adminCard} space-y-2 p-4`}>
              <h3 className="!text-base font-semibold text-content-primary">Ready to go live?</h3>
              <p className="text-xs text-content-secondary">You can&apos;t publish, but you can ask someone who can to check this page.</p>
              <button type="button" onClick={askReview} disabled={Boolean(reviewAt)} className={adminButton("secondary", "sm")}>
                {reviewAt ? "Review requested" : "Ask for review"}
              </button>
            </div>
          )}

          <div className={`${adminCard} space-y-2 p-4`}>
            <h3 className="!text-base font-semibold text-content-primary">Save as template</h3>
            <p className="text-xs text-content-secondary">Keep this layout to start new pages from. Save your page first so the template matches it.</p>
            <input aria-label="Template name" maxLength={60} value={templateName} onChange={(e) => setTemplateName(e.target.value)} placeholder="Template name" className={adminInput} />
            <button type="button" onClick={saveTemplate} disabled={templateName.trim().length < 2} className={adminButton("secondary", "sm")}>
              Save template
            </button>
            {templateNote && (
              <p role="status" className="text-xs text-content-secondary">
                {templateNote}
              </p>
            )}
          </div>

          {canPublish && (
            <SchedulePanel pageId={id} publishAt={schedule.publishAt} unpublishAt={schedule.unpublishAt} onSaved={(next) => {
              setSchedule(next);
              void loadHistory();
            }} />
          )}

          <HistoryList entries={history} restore={restore} />

          <div className={`${adminCard} flex flex-wrap items-center gap-2 p-4`}>
            {live && canPublish && (
              <button type="button" onClick={unpublish} className={adminButton("secondary", "sm")}>
                Unpublish
              </button>
            )}
            <PageActions id={id} title={saved.title} afterDelete="/admin/content" />
            {error && (
              <p role="alert" className={adminErrorText}>
                {error}
              </p>
            )}
          </div>
        </>
      )}
    />
  );
}
