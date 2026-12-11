"use client";

import { useEffect, useState } from "react";
import { PolicyLink } from "@/components/layout/policy-link";

const KEY = "hd_cookie_choice";
const OPEN_EVENT = "hd:cookie-settings";

/** Footer button that reopens the cookie notice. */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      Cookie settings
    </button>
  );
}

const button =
  "min-h-[44px] w-full rounded-full text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2";

export function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [manage, setManage] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    const read = () => {
      try {
        return JSON.parse(localStorage.getItem(KEY) || "null") as { analytics: boolean } | null;
      } catch {
        return null; // storage blocked: just ask again
      }
    };
    if (!read()) setOpen(true);
    const reopen = () => {
      setAnalytics(Boolean(read()?.analytics));
      setManage(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  const save = (allowAnalytics: boolean) => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ analytics: allowAnalytics, at: new Date().toISOString() }));
    } catch {
      /* storage blocked: the choice lasts for this page only */
    }
    setOpen(false);
    setManage(false);
  };

  if (!open) return null;

  return (
    <section
      aria-labelledby="cookie-heading"
      className="fixed inset-x-3 bottom-3 z-50 max-h-[80dvh] overflow-y-auto rounded-3xl border border-rule bg-white p-4 shadow-floating sm:p-6 sm:left-auto sm:right-5 sm:bottom-5 sm:w-[22rem]"
    >
      <h2 id="cookie-heading" className="font-display text-lg text-ink sm:text-xl">
        Cookie preferences
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-body">
        We use one cookie to keep you signed in. No tracking or advertising cookies are used today. Read our{" "}
        <PolicyLink slug="cookies" className="font-semibold text-emerald-800 underline underline-offset-4">
          cookie policy
        </PolicyLink>
        .
      </p>

      {manage && (
        <fieldset className="mt-4 space-y-3 border-t border-rule pt-4 text-sm text-ink">
          <legend className="sr-only">Cookie categories</legend>
          <label className="flex items-start justify-between gap-4">
            <span>
              <span className="font-semibold">Essential</span>
              <span className="block text-content-muted">Needed to sign in. Always on.</span>
            </span>
            <input type="checkbox" checked disabled className="mt-1 h-5 w-5" />
          </label>
          <label className="flex cursor-pointer items-start justify-between gap-4">
            <span>
              <span className="font-semibold">Analytics</span>
              <span className="block text-content-muted">Not used yet. Off unless you allow it.</span>
            </span>
            <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} className="mt-1 h-5 w-5 accent-emerald-800" />
          </label>
        </fieldset>
      )}

      <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-5 sm:grid-cols-1">
        <button type="button" onClick={() => save(true)} className={`${button} bg-emerald-800 text-white hover:bg-emerald-900`}>
          Accept all
        </button>
        <button type="button" onClick={() => save(false)} className={`${button} bg-emerald-800 text-white hover:bg-emerald-900`}>
          Reject all
        </button>
        <button
          type="button"
          onClick={() => (manage ? save(analytics) : setManage(true))}
          className={`${button} col-span-2 border border-emerald-800/40 text-emerald-800 hover:border-emerald-800 sm:col-span-1`}
        >
          {manage ? "Save my choice" : "Manage"}
        </button>
      </div>
    </section>
  );
}
