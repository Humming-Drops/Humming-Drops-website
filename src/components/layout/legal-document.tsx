import React from "react";
import Link from "next/link";
import { ArrowLeft, MessageCircle, Phone, Mail } from "lucide-react";
import { OFFICIAL_CONTACT } from "@/lib/checkout-config";

export interface LegalSection {
  id: string;
  title: string;
  /** Paragraph(s) before the list. */
  intro?: React.ReactNode;
  points?: React.ReactNode[];
  /** Paragraph after the list. */
  outro?: React.ReactNode;
}

interface LegalDocumentProps {
  title: string;
  intro?: React.ReactNode;
  sections: LegalSection[];
  supportText?: string;
  /** Inside a pop-up the dialog supplies the title and there is no page to go back to. */
  inDialog?: boolean;
}

const linkClass =
  "inline-flex items-center gap-2 min-h-[44px] font-semibold text-brand-primary hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary";

/** Inline link styling for links inside legal text. */
export const legalInlineLinkClass =
  "font-semibold text-brand-primary underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary";

/** Shared layout for client-supplied legal pages (terms, refund & pause policy). */
export function LegalDocument({ title, intro, sections, supportText, inDialog = false }: LegalDocumentProps) {
  if (inDialog) {
    return (
      <div className="space-y-6 text-[15px] leading-relaxed">
        {intro && <p>{intro}</p>}
        {sections.map((s) => (
          <section key={s.id}>
            <h2 className="font-display text-lg text-ink">{s.title}</h2>
            {s.intro && <p className="mt-2">{s.intro}</p>}
            {s.points && s.points.length > 0 && (
              <ul className="mt-2 list-disc space-y-1.5 pl-5">
                {s.points.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            )}
            {s.outro && <p className="mt-2">{s.outro}</p>}
          </section>
        ))}
        {supportText && (
          <p>
            {supportText} WhatsApp or call {OFFICIAL_CONTACT.phone}, or email {OFFICIAL_CONTACT.email}.
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="bg-canvas border-b border-line-subtle">
      <article className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-content-primary tracking-tight">
          {title}
        </h1>
        {intro && <p className="mt-5 text-base sm:text-lg text-content-secondary leading-relaxed">{intro}</p>}

        <div className="mt-10 space-y-9">
          {sections.map((s) => (
            <section key={s.id} aria-labelledby={`${s.id}-heading`}>
              <h2 id={`${s.id}-heading`} className="font-display text-xl sm:text-2xl font-bold text-content-primary">
                {s.title}
              </h2>
              {s.intro && <p className="mt-3 text-[15px] text-content-secondary leading-relaxed">{s.intro}</p>}
              {s.points && s.points.length > 0 && (
                <ul className="mt-3 list-disc pl-5 space-y-2 text-[15px] text-content-secondary leading-relaxed marker:text-brand-primary">
                  {s.points.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              )}
              {s.outro && <p className="mt-3 text-[15px] text-content-secondary leading-relaxed">{s.outro}</p>}
            </section>
          ))}
        </div>

        <section aria-labelledby="support-heading" className="mt-10 rounded-3xl bg-surface border border-line-subtle p-6 sm:p-7">
          <h2 id="support-heading" className="font-display text-lg font-bold text-content-primary">
            Contact customer support
          </h2>
          <p className="mt-2 text-sm text-content-secondary">
            {supportText ?? "Reach us through our official support channels:"}
          </p>
          <div className="mt-3 flex flex-col sm:flex-row sm:flex-wrap gap-x-6">
            <a className={linkClass} href={`https://wa.me/91${OFFICIAL_CONTACT.phone}`} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              WhatsApp {OFFICIAL_CONTACT.phone}
            </a>
            <a className={linkClass} href={`tel:+91${OFFICIAL_CONTACT.phone}`}>
              <Phone className="w-4 h-4" aria-hidden="true" />
              Call +91 {OFFICIAL_CONTACT.phone}
            </a>
            <a className={linkClass} href={`mailto:${OFFICIAL_CONTACT.email}`}>
              <Mail className="w-4 h-4" aria-hidden="true" />
              {OFFICIAL_CONTACT.email}
            </a>
          </div>
        </section>

        <Link href="/" className={`mt-8 text-sm ${linkClass}`}>
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to home
        </Link>
      </article>
    </div>
  );
}
