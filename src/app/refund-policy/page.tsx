import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, MessageCircle, Phone, Mail } from "lucide-react";
import { OFFICIAL_CONTACT } from "@/lib/checkout-config";

export const metadata: Metadata = {
  title: "Refund & Pause Policy",
  description:
    "Humming Drops refund policy: confirmed subscription payments are non-refundable. Customers may request an approved pause instead.",
};

/**
 * Refund & pause policy supplied by the client on 2026-12-03 (text used as given).
 *
 * CLIENT INPUT REQUIRED: the client's text leaves two numbers open ([X days] and
 * [Y days]). Set them here once confirmed; until then the page says "to be confirmed".
 */
const MIN_CONSECUTIVE_PAUSE_DAYS: number | null = null;
const MIN_ACTIVE_DAYS_BETWEEN_PAUSES: number | null = null;

const days = (n: number | null) =>
  n === null ? "a number of days (to be confirmed)" : `${n} day${n === 1 ? "" : "s"}`;

const SECTIONS: { id: string; title: string; intro?: string; points: string[]; outro?: string }[] = [
  {
    id: "no-refunds",
    title: "1. No refunds",
    points: [
      "Payments made towards subscriptions are non-refundable once the subscription has been activated.",
      "We do not provide refunds for unused meals, missed deliveries due to customer unavailability, personal schedule changes or failure to consume delivered meals.",
      "Payments for add-ons are also non-refundable once the order has been confirmed and preparation or procurement has started.",
    ],
  },
  {
    id: "pause",
    title: "2. Subscription pause facility",
    intro:
      "Instead of refunds, customers may request to temporarily pause their subscription under the following conditions:",
    points: [
      "Pause requests must be submitted in advance through our official customer support channel.",
      "A pause request must have a valid reason, such as travel, medical requirements or other genuine personal circumstances.",
      "Customers cannot randomly skip individual delivery days.",
      "Alternating daily pauses (for example, one day active, one day paused, followed by another active day) will not be permitted.",
      `A minimum consecutive pause period of ${days(MIN_CONSECUTIVE_PAUSE_DAYS)} must be maintained.`,
      `A minimum active subscription interval of ${days(MIN_ACTIVE_DAYS_BETWEEN_PAUSES)} must be maintained between two pause requests.`,
      "All pause requests are subject to approval and operational feasibility.",
      "Customers must receive confirmation of their pause request before considering the subscription paused.",
    ],
  },
  {
    id: "restart",
    title: "3. Restarting the subscription",
    points: [
      "Customers can request to restart their subscription after the approved pause period.",
      "Restart dates must be communicated in advance.",
      "Delivery schedules will resume based on the confirmed restart date and operational availability.",
      "Any remaining eligible subscription days will be adjusted accordingly.",
    ],
  },
  {
    id: "exceptions",
    title: "4. Exceptional situations",
    intro:
      "In cases involving verified food quality issues, incorrect deliveries, missing items or service failures attributable to Humming Drops, customers may contact our support team for an appropriate resolution.",
    points: [],
    outro: "Depending on the situation, we may provide a replacement, delivery adjustment or subscription credit.",
  },
  {
    id: "updates",
    title: "5. Policy updates",
    intro:
      "Humming Drops reserves the right to revise this policy when necessary. Any material changes will be communicated to customers through appropriate channels.",
    points: [],
  },
];

const linkClass =
  "inline-flex items-center gap-2 min-h-[44px] font-semibold text-brand-primary hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary";

export default function RefundPolicyPage() {
  return (
    <div className="bg-canvas border-b border-line-subtle">
      <article className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-content-primary tracking-tight">
          Refund &amp; Pause Policy
        </h1>
        <p className="mt-5 text-base sm:text-lg text-content-secondary leading-relaxed">
          At Humming Drops, our meals are freshly planned, procured and prepared based on active customer
          subscriptions. Therefore, we follow a no-refund policy for confirmed subscription payments.
        </p>

        <div className="mt-10 space-y-9">
          {SECTIONS.map((s) => (
            <section key={s.id} aria-labelledby={`${s.id}-heading`}>
              <h2 id={`${s.id}-heading`} className="font-display text-xl sm:text-2xl font-bold text-content-primary">
                {s.title}
              </h2>
              {s.intro && <p className="mt-3 text-[15px] text-content-secondary leading-relaxed">{s.intro}</p>}
              {s.points.length > 0 && (
                <ul className="mt-3 list-disc pl-5 space-y-2 text-[15px] text-content-secondary leading-relaxed marker:text-brand-primary">
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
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
            For pause requests, restarts or any assistance, reach us through our official support channels:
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
