"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { adminButton, adminErrorText, adminInput, adminLabel } from "@/components/admin/admin-ui";
import { PAGE_KINDS, starterLayout, type PageKind } from "@/lib/page-kinds";
import type { Layout } from "@/lib/layout";

interface Saved {
  id: string;
  name: string;
  layout: Layout;
}

const slugify = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 70).replace(/-+$/, "");

export function NewPageForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [kind, setKind] = useState<PageKind>("page");
  const [saved, setSaved] = useState<Saved[]>([]);
  const [start, setStart] = useState("");
  useEffect(() => {
    fetch("/api/admin/layouts")
      .then((r) => (r.ok ? r.json() : { templates: [] }))
      .then((j) => setSaved(j.templates ?? []))
      .catch(() => undefined);
  }, []);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = title.trim();
    const base = slugify(name);
    if (base.length < 3) return setError("Give the page a name of at least 3 letters or numbers.");
    setBusy(true);
    setError(null);
    try {
      const list = await (await fetch("/api/admin/content/templates")).json();
      const template = list.templates?.find((t: { slug: string }) => t.slug === "visual-page");
      if (!template) throw new Error("The page template is missing. Run the database migration.");
      // Try the plain address first, then numbered ones if it is taken.
      for (let n = 1; n <= 5; n++) {
        const res = await fetch("/api/admin/content", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            templateId: template.id,
            slug: n === 1 ? base : `${base}-${n}`,
            title: name,
            data: { kind, layout: saved.find((s) => s.id === start)?.layout ?? starterLayout(kind, name) },
          }),
        });
        const json = await res.json().catch(() => ({}));
        if (res.ok) return router.push(`/admin/design/content/${json.page.id}`);
        if (!json.details?.some((d: { field: string }) => d.field === "slug") && res.status !== 409) {
          throw new Error(json.details?.[0]?.message || json.error || "Could not create the page.");
        }
      }
      throw new Error("Pages with this name already exist. Try a different name.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create the page.");
      setBusy(false);
    }
  };

  return (
    <form onSubmit={create} noValidate className="flex flex-wrap items-end gap-3">
      <label className={`${adminLabel} block min-w-60 flex-1`}>
        New page name
        <input value={title} maxLength={150} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Monsoon offers" className={`${adminInput} mt-1.5`} />
      </label>
      <label className={`${adminLabel} block`}>
        Type
        <select value={kind} onChange={(e) => setKind(e.target.value as PageKind)} className={`${adminInput} mt-1.5`}>
          {Object.entries(PAGE_KINDS).map(([key, k]) => (
            <option key={key} value={key}>
              {k.label}
            </option>
          ))}
        </select>
      </label>
      {saved.length > 0 && (
        <label className={`${adminLabel} block`}>
          Start from
          <select value={start} onChange={(e) => setStart(e.target.value)} className={`${adminInput} mt-1.5`}>
            <option value="">A fresh {PAGE_KINDS[kind].label.toLowerCase()}</option>
            {saved.map((s) => (
              <option key={s.id} value={s.id}>
                Saved template: {s.name}
              </option>
            ))}
          </select>
        </label>
      )}
      <button type="submit" disabled={busy} className={adminButton("primary")}>
        {busy ? "Creating…" : "Create and design"}
      </button>
      <p className="w-full text-xs text-content-secondary">{PAGE_KINDS[kind].where}</p>
      {error && (
        <p role="alert" className={`${adminErrorText} w-full`}>
          {error}
        </p>
      )}
    </form>
  );
}
