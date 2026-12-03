import type { Metadata } from "next";
import { LegalDocument, type LegalSection } from "@/components/layout/legal-document";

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

const SECTIONS: LegalSection[] = [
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

export default function RefundPolicyPage() {
  return (
    <LegalDocument
      title="Refund & Pause Policy"
      intro="At Humming Drops, our meals are freshly planned, procured and prepared based on active customer subscriptions. Therefore, we follow a no-refund policy for confirmed subscription payments."
      sections={SECTIONS}
      supportText="For pause requests, restarts or any assistance, reach us through our official support channels:"
    />
  );
}
