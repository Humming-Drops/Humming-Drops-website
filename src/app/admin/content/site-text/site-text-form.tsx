"use client";

import { useState } from "react";
import Link from "next/link";
import { MAX_FAQS, type SiteText } from "@/lib/site-text";
import {
  AdminNotice,
  AdminPageHeader,
  AdminSectionHeading,
  adminButton,
  adminCard,
  adminInput,
  adminLabel,
} from "@/components/admin/admin-ui";

const CARD_NAMES = ["First card (bowls)", "Second card (oats)", "Third card (cooking)"];

function Field({
  label,
  value,
  onChange,
  max,
  long = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  max: number;
  long?: boolean;
}) {
  return (
    <label className={`${adminLabel} block`}>
      {label}
      {long ? (
        <textarea rows={3} maxLength={max} value={value} onChange={(e) => onChange(e.target.value)} className={`${adminInput} mt-1.5`} />
      ) : (
        <input maxLength={max} value={value} onChange={(e) => onChange(e.target.value)} className={`${adminInput} mt-1.5`} />
      )}
    </label>
  );
}

export function SiteTextForm({ initial }: { initial: SiteText }) {
  const [text, setText] = useState(initial);
  const [message, setMessage] = useState<{ tone: "success" | "error"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const set = (patch: Partial<SiteText>) => {
    setText((prev) => ({ ...prev, ...patch }));
    setMessage(null);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const res = await fetch("/api/admin/site-text", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(text),
    }).catch(() => null);
    const json = res ? await res.json().catch(() => ({})) : {};
    setBusy(false);
    setMessage(
      res?.ok
        ? { tone: "success", text: "Saved. The website now shows this text." }
        : { tone: "error", text: json.error || "Could not save." }
    );
  };

  return (
    <form onSubmit={save} className="max-w-3xl space-y-6">
      <AdminPageHeader title="Home page text" description={<p>Saving changes the live website straight away.</p>} />

      <div className={`${adminCard} space-y-4 p-4 sm:p-6`}>
        <AdminSectionHeading>Top of the home page</AdminSectionHeading>
        <Field label="Headline" value={text.heroTitle} onChange={(heroTitle) => set({ heroTitle })} max={60} />
        <Field label="Text under the headline" value={text.heroText} onChange={(heroText) => set({ heroText })} max={200} long />
        <p className="text-xs text-content-secondary">If prices change, update the price mentioned here too.</p>
      </div>

      <div className={`${adminCard} space-y-4 p-4 sm:p-6`}>
        <AdminSectionHeading>Menu</AdminSectionHeading>
        <Field label="Menu heading" value={text.menuHeading} onChange={(menuHeading) => set({ menuHeading })} max={60} />
        {text.menu.map((card, i) => {
          const update = (patch: Partial<typeof card>) =>
            set({ menu: text.menu.map((c, n) => (n === i ? { ...c, ...patch } : c)) });
          return (
            <fieldset key={i} className="space-y-2 border-t border-line-subtle pt-3">
              <legend className="text-sm font-semibold text-content-primary">{CARD_NAMES[i]}</legend>
              <Field label="Title" value={card.title} onChange={(title) => update({ title })} max={40} />
              <Field label="Description" value={card.summary} onChange={(summary) => update({ summary })} max={200} long />
            </fieldset>
          );
        })}
      </div>

      <div className={`${adminCard} space-y-4 p-4 sm:p-6`}>
        <AdminSectionHeading>Common questions</AdminSectionHeading>
        <p className="text-xs text-content-secondary">Shown on the home, plans and contact pages.</p>
        {text.faqs.map((faq, i) => {
          const update = (patch: Partial<typeof faq>) =>
            set({ faqs: text.faqs.map((f, n) => (n === i ? { ...f, ...patch } : f)) });
          return (
            <fieldset key={i} className="space-y-2 border-t border-line-subtle pt-3">
              <legend className="text-sm font-semibold text-content-primary">Question {i + 1}</legend>
              <Field label="Question" value={faq.q} onChange={(q) => update({ q })} max={150} />
              <Field label="Answer" value={faq.a} onChange={(a) => update({ a })} max={800} long />
              <button
                type="button"
                onClick={() => set({ faqs: text.faqs.filter((_, n) => n !== i) })}
                className={adminButton("danger", "sm")}
              >
                Remove question {i + 1}
              </button>
            </fieldset>
          );
        })}
        <button
          type="button"
          disabled={text.faqs.length >= MAX_FAQS}
          onClick={() => set({ faqs: [...text.faqs, { q: "", a: "" }] })}
          className={adminButton("secondary")}
        >
          Add a question
        </button>
      </div>

      {message && <AdminNotice tone={message.tone}>{message.text}</AdminNotice>}
      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={busy} className={adminButton("primary")}>
          {busy ? "Saving…" : "Save and publish"}
        </button>
        <Link href="/admin/content" className={adminButton("secondary")}>
          Back to content
        </Link>
      </div>
    </form>
  );
}
