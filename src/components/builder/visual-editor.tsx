"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Puck, createUsePuck, type Data } from "@puckeditor/core";
// The default stylesheet fetches a font from another website; this one is self-contained.
import "@puckeditor/core/no-external.css";
import { builderConfig } from "@/components/builder/config";
import { adminButton } from "@/components/admin/admin-ui";
import { layoutWarnings } from "@/lib/layout-checks";
import type { Layout } from "@/lib/layout";

const VIEWPORTS = [
  { width: 390, height: "auto" as const, label: "Phone", icon: "Smartphone" as const },
  { width: 820, height: "auto" as const, label: "Tablet", icon: "Tablet" as const },
  { width: 1280, height: "auto" as const, label: "Desktop", icon: "Monitor" as const },
];

type Result = { error?: string };

/** Full-screen drag-and-drop editor. The caller decides where drafts and published pages are stored. */
const usePuck = createUsePuck();
const CLIPBOARD = "hd-block-clipboard";

/** Undo and redo for the page being edited. Ctrl+Z and Ctrl+Y (Cmd on Mac) work too. */
function EditorToolbar() {
  const history = usePuck((state) => state.history);
  const selected = usePuck((state) => state.selectedItem);
  const dispatch = usePuck((state) => state.dispatch);
  const content = usePuck((state) => state.appState.data.content);
  const [checksOpen, setChecksOpen] = useState(false);
  const [note, setNote] = useState("");
  const warnings = layoutWarnings({ root: { props: {} }, content: content as unknown as Layout["content"] });

  const copy = () => {
    if (!selected) return;
    localStorage.setItem(CLIPBOARD, JSON.stringify({ type: selected.type, props: selected.props }));
    setNote("Block copied. Open another page and press Paste block.");
  };
  const paste = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(CLIPBOARD) ?? "null");
      if (!saved?.type || !builderConfig.components[saved.type]) return setNote("Nothing copied yet. Select a block and press Copy block.");
      const item = { type: saved.type, props: { ...saved.props, id: `${saved.type}-${crypto.randomUUID()}` } };
      // insert + replace, so the paste is one step in the undo history
      const zone = "root:default-zone";
      dispatch({ type: "insert", componentType: item.type, destinationIndex: content.length, destinationZone: zone, id: item.props.id });
      dispatch({ type: "replace", destinationIndex: content.length, destinationZone: zone, data: item });
      setNote("Block pasted at the end of the page.");
    } catch {
      setNote("Nothing copied yet. Select a block and press Copy block.");
    }
  };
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
    <div className="border-b border-line-subtle bg-white px-3 py-1.5 md:px-4">
    <div className="no-scrollbar flex items-center gap-2 overflow-x-auto whitespace-nowrap md:flex-wrap md:overflow-visible" role="toolbar" aria-label="Editing tools">
      <button type="button" onClick={history.back} disabled={!canUndo} title="Undo (Ctrl+Z)" className={adminButton("secondary", "sm")}>
        ↶ Undo
      </button>
      <button type="button" onClick={history.forward} disabled={!canRedo} title="Redo (Ctrl+Y)" className={adminButton("secondary", "sm")}>
        ↷ Redo
      </button>
      <button type="button" onClick={copy} disabled={!selected} title="Copy the selected block" className={adminButton("secondary", "sm")}>
        Copy block
      </button>
      <button type="button" onClick={paste} title="Paste the copied block at the end of this page" className={adminButton("secondary", "sm")}>
        Paste block
      </button>
      <button type="button" aria-expanded={checksOpen} onClick={() => setChecksOpen((v) => !v)} className={adminButton(warnings.length ? "secondary" : "ghost", "sm")}>
        {warnings.length ? `${warnings.length} thing${warnings.length === 1 ? "" : "s"} to check` : "Checks: all good"}
      </button>
      <span role="status" className={`text-xs text-content-secondary ${note ? "" : "hidden md:inline"}`}>
        {note || "Steps are remembered while this page is open."}
      </span>
    </div>
    {checksOpen && (
      <ul className="mt-2 max-h-40 space-y-1 overflow-auto text-sm text-content-primary">
        {warnings.length === 0 && <li>Nothing to fix.</li>}
        {warnings.map((w, i) => (
          <li key={i}>
            <strong>{builderConfig.components[w.type]?.label ?? w.type}:</strong> {w.message}
          </li>
        ))}
      </ul>
    )}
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
  draftKey,
  previewHref,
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
  /** Where unsaved work is kept in this browser, so a closed tab doesn't lose it. */
  draftKey?: string;
  /** Staff-only view of the saved draft as visitors would see it. */
  previewHref?: string;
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
    clearCopy();
    setMessage({ ok: true, text: publish ? "Published. Visitors can see it now." : "Draft saved. Visitors still see the old version." });
  };

  // Keep a copy of unsaved work in this browser, and offer it back after a crash or a closed tab.
  const storeKey = draftKey ? `hd-autosave:${draftKey}` : null;
  const [recovered, setRecovered] = useState<{ layout: Layout; at: string } | null>(null);
  useEffect(() => {
    if (!storeKey) return;
    try {
      const saved = JSON.parse(localStorage.getItem(storeKey) ?? "null");
      if (saved?.layout && JSON.stringify(saved.layout) !== JSON.stringify(initial)) setRecovered(saved);
    } catch {
      /* ignore damaged data */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storeKey]);
  const autosave = useRef<ReturnType<typeof setTimeout> | null>(null);
  const keepCopy = (next: Data) => {
    if (!storeKey) return;
    if (autosave.current) clearTimeout(autosave.current);
    autosave.current = setTimeout(() => {
      try {
        localStorage.setItem(storeKey, JSON.stringify({ layout: next, at: new Date().toISOString() }));
      } catch {
        /* storage full or blocked */
      }
    }, 800);
  };
  const clearCopy = () => {
    if (autosave.current) clearTimeout(autosave.current);
    if (storeKey) localStorage.removeItem(storeKey);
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
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-line-subtle px-3 py-2 md:px-4">
        <Link
          href={backHref}
          onClick={(e) => {
            if (dirty && !window.confirm("Leave without saving your changes?")) e.preventDefault();
          }}
          className={adminButton("ghost", "sm")}
        >
          ← Back
        </Link>
        <h1 className="max-w-[45vw] truncate !text-base font-semibold text-content-primary md:max-w-none">{title}</h1>
        <p role="status" className={`${message || dirty ? "" : "hidden md:block"} text-xs ${message && !message.ok ? "font-semibold text-red-700" : "text-content-secondary"}`}>
          {message ? message.text : dirty ? "Unsaved changes" : "Drag blocks from the left. Click a block to edit it."}
        </p>
        <div className="no-scrollbar order-last flex w-full gap-2 overflow-x-auto whitespace-nowrap md:order-none md:ml-auto md:w-auto md:flex-wrap md:overflow-visible">
          {previewHref && (
            <a href={previewHref} target="_blank" rel="noopener noreferrer" className={adminButton("ghost", "sm")} title="Opens your last saved draft the way visitors will see it">
              Preview
            </a>
          )}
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
        </div>
        <div className="ml-auto flex gap-2 md:ml-0">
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
      {recovered && (
        <div role="alert" className="flex flex-wrap items-center gap-3 border-b border-amber-300 bg-amber-50 px-4 py-2 text-sm text-content-primary">
          <span>Unsaved changes from {new Date(recovered.at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} were found in this browser.</span>
          <button
            type="button"
            className={adminButton("secondary", "sm")}
            onClick={() => {
              restore(recovered.layout);
              setRecovered(null);
            }}
          >
            Restore them
          </button>
          <button
            type="button"
            className={adminButton("ghost", "sm")}
            onClick={() => {
              clearCopy();
              setRecovered(null);
            }}
          >
            Discard
          </button>
        </div>
      )}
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
              keepCopy(next);
            }
            data.current = next;
          }}
          overrides={{
            header: () => <EditorToolbar />,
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
