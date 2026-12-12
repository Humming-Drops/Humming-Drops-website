"use client";

import { useEffect, useState } from "react";

interface MediaFile {
  id: string;
  url: string;
  fileName: string | null;
}

/** Recently uploaded pictures, to pick one instead of uploading it again. */
export function MediaPicker({ onPick }: { onPick: (url: string) => void }) {
  const [files, setFiles] = useState<MediaFile[] | null>(null);
  useEffect(() => {
    fetch("/api/admin/media")
      .then((r) => (r.ok ? r.json() : { files: [] }))
      .then((j) => setFiles(j.files ?? []))
      .catch(() => setFiles([]));
  }, []);
  if (files === null) return <p className="text-xs text-content-secondary">Loading pictures…</p>;
  if (files.length === 0) return <p className="text-xs text-content-secondary">No uploaded pictures yet.</p>;
  return (
    <ul className="grid max-h-56 grid-cols-3 gap-2 overflow-auto rounded-xl border border-line-subtle p-2">
      {files.slice(0, 60).map((f) => (
        <li key={f.id}>
          <button type="button" onClick={() => onPick(f.url)} className="block w-full overflow-hidden rounded-lg border border-line-subtle focus-visible:ring-2 focus-visible:ring-brand-primary" aria-label={`Use ${f.fileName ?? "this picture"}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.url} alt="" className="aspect-square w-full object-cover" />
          </button>
        </li>
      ))}
    </ul>
  );
}
