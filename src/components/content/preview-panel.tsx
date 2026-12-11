"use client";

import { useState } from "react";
import { ContentRenderer } from "@/components/content/content-renderer";
import { adminButton } from "@/components/admin/admin-ui";

/** Shows a page as visitors will see it, at desktop or phone width. Links are inert. */
export function PreviewPanel({ templateSlug, data }: { templateSlug: string; data: Record<string, unknown> }) {
  const [device, setDevice] = useState<"desktop" | "phone">("desktop");

  return (
    <section aria-label="Live preview" className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-xl text-content-primary">Live preview</h3>
        <div className="flex gap-2" role="group" aria-label="Preview width">
          {(["desktop", "phone"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={device === option}
              onClick={() => setDevice(option)}
              className={adminButton(device === option ? "primary" : "secondary", "sm")}
            >
              {option === "desktop" ? "Desktop" : "Phone"}
            </button>
          ))}
        </div>
      </div>
      <div
        className="max-h-[75vh] overflow-y-auto rounded-3xl border border-line-subtle bg-canvas p-4 sm:p-6"
        onClickCapture={(e) => {
          if ((e.target as HTMLElement).closest("a")) e.preventDefault();
        }}
      >
        <div className={device === "phone" ? "mx-auto max-w-[360px]" : ""}>
          <ContentRenderer templateSlug={templateSlug} data={data} />
        </div>
      </div>
    </section>
  );
}
