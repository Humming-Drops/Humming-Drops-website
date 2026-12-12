"use client";

import { useState } from "react";
import { MediaPicker } from "@/components/content/media-picker";
import { adminErrorText, adminHelpText, adminInput, adminButton } from "@/components/admin/admin-ui";

/** Upload a picture, or paste a link to one. */
export function ImageInput({
  id,
  value,
  onChange,
  describedBy,
}: {
  id: string;
  value: string;
  onChange: (url: string) => void;
  describedBy?: string;
}) {
  const [busy, setBusy] = useState(false);
  const [library, setLibrary] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const upload = async (file: File | undefined) => {
    if (!file) return;
    setError(null);
    setBusy(true);
    try {
      const body = new FormData();
      body.append("file", file);
      const res = await fetch("/api/admin/content/upload", { method: "POST", body });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) setError(json.error || "The upload failed.");
      else onChange(json.url);
    } catch {
      setError("Network error during upload.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-2">
      {value && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="Selected picture" className="max-h-40 rounded-xl border border-line-subtle" />
      )}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          void upload(e.dataTransfer.files[0]);
        }}
        className="flex flex-wrap items-center gap-3 rounded-xl border border-dashed border-line-subtle p-3"
      >
        <label className={`${adminButton("secondary", "sm")} cursor-pointer focus-within:ring-2 focus-within:ring-brand-primary`}>
          {busy ? "Uploading…" : value ? "Replace picture" : "Upload picture"}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            disabled={busy}
            onChange={(e) => void upload(e.target.files?.[0])}
            className="sr-only"
          />
        </label>
        <span className={adminHelpText}>or drop it here. JPG, PNG or WebP, up to 5 MB.</span>
        <button type="button" aria-expanded={library} onClick={() => setLibrary((v) => !v)} className={adminButton("ghost", "sm")}>
          Choose from library
        </button>
        {value && (
          <button type="button" onClick={() => onChange("")} className={adminButton("ghost", "sm")}>
            Remove
          </button>
        )}
      </div>
      {library && (
        <MediaPicker
          onPick={(url) => {
            onChange(url);
            setLibrary(false);
          }}
        />
      )}
      <input
        id={id}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Or paste an image link: https://"
        aria-describedby={describedBy}
        className={adminInput}
      />
      {error && (
        <p role="alert" className={adminErrorText}>
          {error}
        </p>
      )}
    </div>
  );
}
