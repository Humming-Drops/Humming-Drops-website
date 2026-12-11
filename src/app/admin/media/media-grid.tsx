"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { adminButton, adminCard } from "@/components/admin/admin-ui";

interface File {
  id: string;
  url: string;
  name: string | null;
  size: number;
  at: string;
}

export function MediaGrid({ files }: { files: File[] }) {
  const router = useRouter();
  const [note, setNote] = useState("");
  if (files.length === 0) return <p className="text-sm text-content-secondary">No pictures yet. Upload one from any page in the editor and it will appear here.</p>;

  const copy = async (url: string) => {
    const full = url.startsWith("/") ? `${window.location.origin}${url}` : url;
    await navigator.clipboard.writeText(full).catch(() => null);
    setNote("Link copied.");
  };
  const remove = async (id: string) => {
    const res = await fetch(`/api/admin/media?id=${id}`, { method: "DELETE" });
    setNote(res.ok ? "Removed from the list." : "Could not remove it.");
    router.refresh();
  };

  return (
    <div className="space-y-3">
      <p role="status" className="min-h-5 text-sm text-content-secondary">
        {note}
      </p>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {files.map((f) => (
          <li key={f.id} className={`${adminCard} overflow-hidden`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.url} alt={f.name ?? "Uploaded picture"} className="aspect-[4/3] w-full object-cover" />
            <div className="space-y-2 p-3">
              <p className="truncate text-sm font-semibold text-content-primary">{f.name ?? "Picture"}</p>
              <p className="text-xs text-content-secondary">
                {(f.size / 1024).toFixed(0)} KB, {new Date(f.at).toLocaleDateString("en-IN")}
              </p>
              <div className="flex gap-2">
                <button type="button" onClick={() => copy(f.url)} className={adminButton("secondary", "sm")}>
                  Copy link
                </button>
                <button type="button" onClick={() => remove(f.id)} className={adminButton("ghost", "sm")}>
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
