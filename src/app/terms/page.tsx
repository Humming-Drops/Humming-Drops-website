import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument, legalInlineLinkClass, type LegalSection } from "@/components/layout/legal-document";

export const metadata: Metadata = {
  title: "Subscription Terms & Conditions",
  description: "Terms & Conditions for Humming Drops subscriptions, deliveries, pauses, payments and add-ons.",
};

/** Subscription Terms & Conditions supplied by the client on 2026-12-03 (text used as given). */
const SECTIONS: LegalSection[] = [
  {
    id: "structure",
    title: "1. Subscription structure",
    points: [
      "Humming Drops operates on a single primary subscription model.",
      "The main subscription includes the meals and services explicitly mentioned at the time of purchase.",
      "Additional food products and services are offered as optional add-ons and are charged separately.",
      "Add-ons are not automatically included in the main subscription.",
    ],
  },
  {
    id: "activation",
    title: "2. Subscription activation",
    points: [
      "A subscription becomes active after successful payment confirmation.",
      "Customers must provide accurate personal details, contact information and delivery addresses.",
      "The subscription start date and delivery schedule will be confirmed during registration or through customer communication.",
    ],
  },
  {
    id: "menu",
    title: "3. Menu and ingredients",
    points: [
      "Humming Drops prepares meals according to its published menu and nutritional approach.",
      "Menu items and ingredients may occasionally change due to seasonal availability, procurement limitations or operational requirements.",
      "Any significant substitution will be communicated wherever reasonably possible.",
      "Nutritional and calorie information, where displayed, should be treated as approximate.",
    ],
  },
  {
    id: "delivery",
    title: "4. Delivery schedule",
    points: [
      "Deliveries will be made according to the confirmed subscription schedule.",
      "Customers must ensure that someone is available to receive the delivery.",
      "Incorrect addresses, unreachable phone numbers or customer unavailability may result in unsuccessful deliveries.",
      "Unsuccessful deliveries caused by customer-side circumstances will not automatically qualify for replacement or refund.",
      "Customers must communicate delivery address or schedule changes in advance.",
    ],
  },
  {
    id: "pause",
    title: "5. Subscription pause and restart",
    points: [
      <>
        Customers may request a temporary pause subject to the Humming Drops{" "}
        <Link href="/refund-policy" className={legalInlineLinkClass}>
          Pause Policy
        </Link>
        .
      </>,
      "Valid reasons must be provided for pause requests.",
      "Random daily skipping or alternate-day subscription activation and deactivation will not be permitted.",
      "Minimum pause duration and minimum active intervals between pauses will apply.",
      "Pause requests require prior approval and confirmation.",
      "Restart dates must be communicated in advance.",
    ],
  },
  {
    id: "payments",
    title: "6. Payments and add-ons",
    points: [
      "Subscription payments must be completed through the available payment methods.",
      "Add-ons are optional and charged separately.",
      "Customers must review the final order summary before confirming payment.",
      "Confirmed add-on orders cannot be cancelled once preparation or procurement has commenced.",
      "Any applicable taxes and additional charges will be displayed during checkout.",
    ],
  },
  {
    id: "food-safety",
    title: "7. Food safety and customer responsibility",
    points: [
      "Customers should follow the storage, refrigeration and consumption instructions provided with their meals.",
      "Customers must inform Humming Drops about known food allergies or relevant dietary restrictions before ordering.",
      "Humming Drops cannot guarantee the absence of cross-contact with every possible allergen unless explicitly confirmed.",
      "Customers should inspect food upon delivery and promptly report any quality or packaging concerns.",
    ],
  },
  {
    id: "health",
    title: "8. Health disclaimer",
    points: [
      "Humming Drops provides food products designed to support balanced nutrition and healthier lifestyle habits.",
      "Our meals are not intended to diagnose, treat or cure medical conditions.",
      "Customers with specific medical or dietary requirements should consult qualified healthcare professionals.",
      "Mental wellness activities and resources are not substitutes for professional mental healthcare.",
    ],
  },
  {
    id: "changes",
    title: "9. Changes and service interruptions",
    points: [
      "Humming Drops may make reasonable changes to menus, prices, delivery schedules and services.",
      "Customers will be informed of material changes affecting their subscriptions.",
      "Unforeseen circumstances such as severe weather, supply disruptions or other operational emergencies may affect delivery schedules.",
    ],
  },
  {
    id: "support",
    title: "10. Customer support and complaints",
    points: [
      "Customers can contact our official support team for subscription, delivery, payment and food quality concerns.",
      "Complaints should include the relevant order details and supporting information wherever possible.",
      "Humming Drops will review complaints and provide an appropriate resolution in accordance with its applicable policies.",
    ],
  },
  {
    id: "law",
    title: "11. Governing law",
    intro:
      "These Terms & Conditions are governed by the applicable laws of India. Any disputes will be handled in accordance with applicable Indian law and the jurisdiction specified by Humming Drops.",
  },
  {
    id: "acceptance",
    title: "12. Acceptance",
    intro: (
      <>
        By purchasing a Humming Drops subscription or add-on, customers acknowledge that they have read and agreed to
        these Terms &amp; Conditions and the{" "}
        <Link href="/refund-policy" className={legalInlineLinkClass}>
          applicable policies
        </Link>
        .
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalDocument
      title="Subscription Terms & Conditions"
      sections={SECTIONS}
      supportText="For subscription, delivery, payment or food quality concerns, contact our official support team:"
    />
  );
}
