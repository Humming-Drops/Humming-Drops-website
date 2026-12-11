"use client";

import { useState } from "react";
import Link from "next/link";
import { DEFAULT_THEME, HEADING_FONTS, THEME_COLORS, type Theme } from "@/lib/theme";
import { ImageInput } from "@/components/content/image-input";
import { AdminNotice, AdminPageHeader, AdminSectionHeading, adminButton, adminCard, adminInput, adminLabel } from "@/components/admin/admin-ui";

/** A miniature of the site drawn with the unsaved choices. */
function ThemePreview({ theme }: { theme: Theme }) {
  const c = theme.colors;
  const font = HEADING_FONTS[theme.headingFont].stack || undefined;
  const heading = { fontFamily: font, color: c.ink };
  const button = (background: string, color: string, label: string) => (
    <span style={{ background, color }} className="inline-block rounded-full px-4 py-2 text-xs font-semibold">
      {label}
    </span>
  );
  return (
    <div aria-label="Theme preview" style={{ background: c.background }} className="overflow-hidden rounded-3xl border border-line-subtle">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={theme.logo} alt="Logo" className="h-10 w-auto" />
        <span className="flex flex-wrap gap-3 text-xs font-medium" style={{ color: c.ink }}>
          {theme.menu.map((m, i) => (
            <span key={i}>{m.label}</span>
          ))}
        </span>
        {button(c.primary, "#ffffff", theme.buttonLabel)}
      </div>
      <div className="px-5 py-8">
        <p className="text-3xl leading-tight" style={heading}>
          Breakfast, made this morning
        </p>
        <p className="mt-2 text-sm" style={{ color: c.body }}>
          Fresh bowls and oats, cooked in Bangalore and delivered to your door.
        </p>
        <p className="mt-4">{button(c.primary, "#ffffff", "Choose your plan")}</p>
      </div>
      <div className="px-5 py-6" style={{ background: c.tint }}>
        <p className="text-xl" style={heading}>
          Your morning, sorted
        </p>
        <p className="mt-1 text-sm" style={{ color: c.body }}>
          A soft tinted section.
        </p>
      </div>
      <div className="px-5 py-6 text-white" style={{ background: c.dark }}>
        <p className="mb-3 text-xl" style={{ fontFamily: font }}>
          Care for your mind, too
        </p>
        {button(c.accent, c.dark, "Explore MedCity Smiles")}
        <p className="mt-6 text-xs opacity-80">© {theme.footerName}</p>
      </div>
    </div>
  );
}

export function ThemeForm({ initial }: { initial: Theme }) {
  const [theme, setTheme] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ tone: "success" | "error"; text: string } | null>(null);

  const set = (patch: Partial<Theme>) => {
    setTheme((prev) => ({ ...prev, ...patch }));
    setMessage(null);
  };
  const setLink = (i: number, patch: Partial<Theme["menu"][number]>) =>
    set({ menu: theme.menu.map((m, n) => (n === i ? { ...m, ...patch } : m)) });
  const move = (i: number, by: -1 | 1) => {
    const menu = [...theme.menu];
    [menu[i], menu[i + by]] = [menu[i + by], menu[i]];
    set({ menu });
  };

  const send = async (method: "PUT" | "DELETE") => {
    setBusy(true);
    const res = await fetch("/api/admin/theme", {
      method,
      headers: { "Content-Type": "application/json" },
      body: method === "PUT" ? JSON.stringify(theme) : undefined,
    }).catch(() => null);
    const json = res ? await res.json().catch(() => ({})) : {};
    if (res?.ok) {
      // Reload so the admin itself picks up the new colours.
      window.location.reload();
      return;
    }
    setBusy(false);
    setMessage({ tone: "error", text: json.error || "Could not save." });
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader title="Theme" description={<p>Colours, font, logo, menu and footer for the whole website.</p>} />
      <div className="grid items-start gap-6 xl:grid-cols-2">
        <form
          className="space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            void send("PUT");
          }}
        >
          <div className={`${adminCard} space-y-3 p-5`}>
            <AdminSectionHeading>Colours</AdminSectionHeading>
            {THEME_COLORS.map(({ key, label }) => (
              <label key={key} className="flex items-center justify-between gap-4 text-sm text-content-primary">
                {label}
                <input
                  type="color"
                  value={theme.colors[key]}
                  onChange={(e) => set({ colors: { ...theme.colors, [key]: e.target.value } })}
                  className="h-9 w-16 cursor-pointer rounded border border-line-subtle bg-white"
                />
              </label>
            ))}
            <p className="text-xs text-content-secondary">Keep text and background clearly different so everyone can read the site.</p>
          </div>

          <div className={`${adminCard} space-y-4 p-5`}>
            <AdminSectionHeading>Font and logo</AdminSectionHeading>
            <label className={`${adminLabel} block`}>
              Heading font
              <select
                value={theme.headingFont}
                onChange={(e) => set({ headingFont: e.target.value as Theme["headingFont"] })}
                className={`${adminInput} mt-1.5`}
              >
                {Object.entries(HEADING_FONTS).map(([key, f]) => (
                  <option key={key} value={key}>
                    {f.label}
                  </option>
                ))}
              </select>
            </label>
            <div>
              <p className={`${adminLabel} mb-1.5`}>Logo</p>
              <ImageInput id="theme-logo" value={theme.logo} onChange={(logo) => set({ logo: logo || DEFAULT_THEME.logo })} />
            </div>
          </div>

          <div className={`${adminCard} space-y-3 p-5`}>
            <AdminSectionHeading>Menu and footer</AdminSectionHeading>
            {theme.menu.map((m, i) => (
              <div key={i} className="flex flex-wrap items-center gap-2">
                <input aria-label={`Link ${i + 1} name`} value={m.label} onChange={(e) => setLink(i, { label: e.target.value })} className={`${adminInput} !w-36`} />
                <input aria-label={`Link ${i + 1} address`} value={m.href} onChange={(e) => setLink(i, { href: e.target.value })} className={`${adminInput} min-w-40 flex-1`} />
                <button type="button" disabled={i === 0} onClick={() => move(i, -1)} aria-label={`Move link ${i + 1} up`} className={adminButton("ghost", "sm")}>
                  Up
                </button>
                <button type="button" disabled={i === theme.menu.length - 1} onClick={() => move(i, 1)} aria-label={`Move link ${i + 1} down`} className={adminButton("ghost", "sm")}>
                  Down
                </button>
                <button type="button" onClick={() => set({ menu: theme.menu.filter((_, n) => n !== i) })} aria-label={`Remove link ${i + 1}`} className={adminButton("danger", "sm")}>
                  Remove
                </button>
              </div>
            ))}
            <button type="button" disabled={theme.menu.length >= 6} onClick={() => set({ menu: [...theme.menu, { label: "New link", href: "/journal" }] })} className={adminButton("secondary", "sm")}>
              Add link
            </button>
            <label className={`${adminLabel} block`}>
              Header button text
              <input maxLength={24} value={theme.buttonLabel} onChange={(e) => set({ buttonLabel: e.target.value })} className={`${adminInput} mt-1.5`} />
            </label>
            <label className={`${adminLabel} block`}>
              Name in the footer
              <input maxLength={60} value={theme.footerName} onChange={(e) => set({ footerName: e.target.value })} className={`${adminInput} mt-1.5`} />
            </label>
          </div>

          {message && <AdminNotice tone={message.tone}>{message.text}</AdminNotice>}
          <div className="flex flex-wrap gap-3">
            <button type="submit" disabled={busy} className={adminButton("primary")}>
              {busy ? "Saving…" : "Save and publish"}
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => window.confirm("Go back to the original colours, font, logo and menu?") && void send("DELETE")}
              className={adminButton("danger")}
            >
              Reset to original
            </button>
            <Link href="/admin/content" className={adminButton("secondary")}>
              Back
            </Link>
          </div>
        </form>
        <div className="xl:sticky xl:top-4">
          <ThemePreview theme={theme} />
        </div>
      </div>
    </div>
  );
}
