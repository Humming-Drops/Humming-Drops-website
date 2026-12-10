"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { Terms } from "@/content/legal/terms";
import { RefundPolicy } from "@/content/legal/refund";
import { Privacy } from "@/content/legal/privacy";
import { Cookies } from "@/content/legal/cookies";

const POLICIES = {
  terms: { href: "/terms", title: "Terms and conditions", Body: Terms },
  refund: { href: "/refund-policy", title: "Refund and pause policy", Body: RefundPolicy },
  privacy: { href: "/privacy", title: "Privacy policy", Body: Privacy },
  cookies: { href: "/cookie-policy", title: "Cookie policy", Body: Cookies },
} as const;

export type PolicySlug = keyof typeof POLICIES;

/**
 * A link that opens a policy in a pop-up. It is a real link, so it still works
 * without JavaScript, in a new tab, or when someone shares the address.
 */
export function PolicyLink({ slug, className, children }: { slug: PolicySlug; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const { href, title, Body } = POLICIES[slug];

  const close = () => ref.current?.close();

  useEffect(() => {
    if (!open) return;
    ref.current?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <a
        href={href}
        className={className}
        aria-haspopup="dialog"
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey) return;
          e.preventDefault();
          setOpen(true);
        }}
      >
        {children}
      </a>
      {/* Portalled to <body>: the link may sit inside a <label> or a <footer>. */}
      {open &&
        createPortal(
      <dialog
        ref={ref}
        aria-label={title}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          e.stopPropagation(); // React events bubble through portals
          if (e.target === ref.current) close(); // click on the backdrop
        }}
        className="m-auto max-h-[85dvh] w-[min(44rem,calc(100%-2rem))] overflow-hidden rounded-2xl bg-paper p-0 text-left text-body backdrop:bg-emerald-950/60"
      >
          <div className="flex max-h-[85dvh] flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-rule px-5 py-3 sm:px-7">
              <p className="font-display text-xl text-ink">{title}</p>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-ink hover:bg-paper-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div tabIndex={0} className="overflow-y-auto px-5 py-6 sm:px-7">
              <Body inDialog />
            </div>
          </div>
      </dialog>,
          document.body
        )}
    </>
  );
}
