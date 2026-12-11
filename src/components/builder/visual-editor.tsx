"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Puck, createUsePuck, type Data } from "@puckeditor/core";
// The default stylesheet fetches a font from another website; this one is self-contained.
import "@puckeditor/core/no-external.css";
import { builderConfig } from "@/components/builder/config";
import { adminButton } from "@/components/admin/admin-ui";
import type { Layout } from "@/lib/layout";

const VIEWPORTS = [
  { width: 390, height: "auto" as const, label: "Phone", icon: "Smartphone" as const },
  { width: 820, height: "auto" as const, label: "Tablet", icon: "Tablet" as const },
  { width: 1280, height: "auto" as const, label: "Desktop", icon: "Monitor" as const },
];

type Result = { error?: string };

/** Full-screen drag-and-drop editor. The caller decides where drafts and published pages are stored. */
const usePuck = createUsePuck();

/** Undo and redo for the page being edited. Ctrl+Z and Ctrl+Y (Cmd on Mac) work too. */
function UndoRedo() {
  const history = usePuck((state) => state.history);
  const canUndo = history.hasPast;
  const canRedo = history.hasFuture;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
      const target = e.target as HTMLElement | null;
      // Inside a text box the browser undoes typing; leave that alone.
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      const key = e.key.toLowerCase();
      if (key === "z" && !e.shiftKey) {
        e.preventDefault();
        if (history.hasPast) history.back();
      } else if (key === "y" || (key === "z" && e.shiftKey)) {
        e.preventDefault();
        if (history.hasFuture) history.forward();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [history]);

  return (
    <div className="flex items-center gap-2 border-b border-line-subtle bg-white px-4 py-1.5" role="toolbar" aria-label="Undo and redo">
      <button type="button" onClick={history.back} disabled={!canUndo} title="Undo (Ctrl+Z)" className={adminButton("secondary", "sm")}>
        ↶ Undo
      </button>
      <button type="button" onClick={history.forward} disabled={!canRedo} title="Redo (Ctrl+Y)" className={adminButton("secondary", "sm")}>
        ↷ Redo
      </button>
      <span className="text-xs text-content-secondary">Steps are remembered while this page is open.</span>
    </div>
  );
}

export function VisualEditor({
  title,
  initial,
  backHref,
  viewHref,
  theme,
  canPublish,
  canSaveDraft = true,
  onSave,
  onReset,
  panelLabel,
  panel,
  extraDirty = false,
}: {
  title: string;
  initial: Layout;
  backHref: string;
  viewHref?: string;
  theme?: "medcity";
  canPublish: boolean;
  canSaveDraft?: boolean;
  onSave: (layout: Layout, publish: boolean) => Promise<Result>;
  onReset?: () => Promise<Result>;
  panelLabel?: string;
  /** Side panel for settings and history. `restore` loads an earlier layout into the editor. */
  panel?: (tools: { restore: (layout: Layout) => void; dirty: boolean }) => React.ReactNode;
  /** Unsaved changes outside the layout, such as the page name. */
  extraDirty?: boolean;
}) {
  const data = useRef<Data>(initial as unknown as Data);
  const [source, setSource] = useState({ layout: initial, version: 0 });
  const [panelOpen, setPanelOpen] = useState(false);
  const [layoutDirty, setDirty] = useState(false);
  const dirty = layoutDirty || extraDirty;
  // The editor library makes different element ids on the server and in the browser, so draw it in the browser only.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const save = async (publish: boolean) => {
    setBusy(true);
    setMessage(null);
    const result = await onSave(data.current as unknown as Layout, publish);
    setBusy(false);
    if (result.error) return setMessage({ ok: false, text: result.error });
    setDirty(false);
    setMessage({ ok: true, text: publish ? "Published. Visitors can see it now." : "Draft saved. Visitors still see the old version." });
  };

  const restore = (layout: Layout) => {
    data.current = layout as unknown as Data;
    setSource((prev) => ({ layout, version: prev.version + 1 }));
    setPanelOpen(false);
    setDirty(true);
    setMessage({ ok: true, text: "Earlier version loaded. Check it, then publish or save to keep it." });
  };

  const reset = async () => {
    if (!onReset || !window.confirm("Put this page back to its original design? Your changes to it will be removed.")) return;
    setBusy(true);
    const result = await onReset();
    if (result.error) {
      setBusy(false);
      return setMessage({ ok: false, text: result.error });
    }
    setDirty(false);
    window.location.reload();
  };

  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-white">
      <div className="flex flex-wrap items-center gap-3 border-b border-line-subtle px-4 py-2">
        <Link
          href={backHref}
          onClick={(e) => {
            if (dirty && !window.confirm("Leave without saving your changes?")) e.preventDefault();
          }}
          className={adminButton("ghost", "sm")}
        >
          ← Back
        </Link>
        <h1 className="!text-base font-semibold text-content-primary">{title}</h1>
        <p role="status" className={`text-xs ${message && !message.ok ? "font-semibold text-red-700" : "text-content-secondary"}`}>
          {message ? message.text : dirty ? "Unsaved changes" : "Drag blocks from the left. Click a block to edit it."}
        </p>
        <div className="ml-auto flex flex-wrap gap-2">
          {viewHref && (
            <a href={viewHref} target="_blank" rel="noopener noreferrer" className={adminButton("ghost", "sm")}>
              View live page
            </a>
          )}
          {panel && (
            <button type="button" aria-expanded={panelOpen} onClick={() => setPanelOpen((v) => !v)} className={adminButton("secondary", "sm")}>
              {panelLabel}
            </button>
          )}
          {onReset && canPublish && (
            <button type="button" disabled={busy} onClick={reset} className={adminButton("danger", "sm")}>
              Reset to original
            </button>
          )}
          {canSaveDraft && (
            <button type="button" disabled={busy} onClick={() => save(false)} className={adminButton("secondary", "sm")}>
              Save draft
            </button>
          )}
          {canPublish && (
            <button type="button" disabled={busy} onClick={() => save(true)} className={adminButton("primary", "sm")}>
              {busy ? "Working…" : "Publish"}
            </button>
          )}
        </div>
      </div>
      <div className="relative min-h-0 flex-1 overflow-auto">
        {panel && panelOpen && (
          <aside
            aria-label={panelLabel}
            className="absolute inset-y-0 right-0 z-[70] w-full max-w-md space-y-4 overflow-y-auto border-l border-line-subtle bg-canvas p-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="!text-lg font-semibold text-content-primary">{panelLabel}</h2>
              <button type="button" onClick={() => setPanelOpen(false)} className={adminButton("ghost", "sm")}>
                Close
              </button>
            </div>
            {panel({ restore, dirty })}
          </aside>
        )}
        {!mounted && <p className="p-6 text-sm text-content-secondary">Loading the editor…</p>}
        {mounted && <Puck
          key={source.version}
          config={builderConfig}
          data={source.layout as unknown as Data}
          height="100%"
          viewports={VIEWPORTS}
          onChange={(next) => {
            // Puck also reports once on load; only real edits count.
            if (JSON.stringify(next.content) !== JSON.stringify(data.current.content)) {
              setDirty(true);
              setMessage(null);
            }
            data.current = next;
          }}
          overrides={{
            header: () => <UndoRedo />,
            // The preview is a separate document: give it the site's fonts and colour theme.
            iframe: ({ children, document: frame }) => {
              if (frame) {
                frame.documentElement.className = document.documentElement.className;
                frame.documentElement.dataset.theme = theme ?? "humming";
              }
              return <>{children}</>;
            },
          }}
        />}
      </div>
    </div>
  );
}
