import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument, legalInlineLinkClass, type LegalSection } from "@/components/layout/legal-document";

export const metadata: Metadata = {
  title: "Data Privacy Policy",
  description: "How Humming Drops collects, uses, shares and protects your personal information.",
};

/**
 * Drafted from what the platform actually collects (accounts, delivery addresses, dietary preferences,
 * payments, MedCity Smiles health information). Items the client has not confirmed are marked
 * CLIENT INPUT REQUIRED and must be reviewed by the client / legal counsel before launch.
 */
const SECTIONS: LegalSection[] = [
  {
    id: "collect",
    title: "1. Information we collect",
    points: [
      "Account details: your name, email address, mobile number and password (stored only as a secure hash).",
      "Delivery details: delivery addresses, pincode and delivery instructions.",
      "Dietary information: dietary type, allergies and notes you share so we can prepare your meals safely.",
      "Subscription and payment records: your plan, add-ons, order status and payment confirmations. Card, UPI and bank details are handled by our payment provider and are not stored by Humming Drops.",
      "Health information: if you take part in MedCity Smiles health checkups, readings such as blood sugar, cholesterol and blood pressure. This is sensitive information and is only collected where you choose to take part.",
      "Messages and enquiries you send us through the contact form, email, phone or WhatsApp.",
      "Technical information: a sign-in session cookie and basic server logs needed to keep the service secure. See our Cookie Policy.",
    ],
  },
  {
    id: "use",
    title: "2. How we use your information",
    points: [
      "To create and manage your account and subscription.",
      "To prepare and deliver your meals to the right address, respecting your dietary needs and allergies.",
      "To process payments, confirm orders and handle pauses, refunds and support requests.",
      "To contact you about your deliveries, subscription changes and service updates.",
      "To provide MedCity Smiles community and health-checkup services you have signed up for.",
      "To keep the platform secure, prevent fraud and meet legal obligations.",
    ],
    outro: "We do not sell your personal information.",
  },
  {
    id: "health",
    title: "3. Health information",
    points: [
      "Health readings are used only to provide the MedCity Smiles services you have asked for.",
      "You can only view your own health information when signed in. It is not shown publicly.",
      "Humming Drops does not provide medical diagnosis or treatment. See the health disclaimer in our Terms & Conditions.",
    ],
  },
  {
    id: "sharing",
    title: "4. Who we share information with",
    intro: "We share information only where needed to deliver the service:",
    points: [
      "Our payment provider, to process subscription payments.",
      "Delivery and kitchen staff, limited to what is needed to prepare and deliver your order (name, address, phone, dietary needs).",
      "Partner organisations, MedCity Health Labs and Berrybeats Cafe, where needed to provide the checkups and services you have signed up for. CLIENT INPUT REQUIRED: confirm exactly what is shared with each partner.",
      "Authorities, where the law requires it.",
    ],
  },
  {
    id: "retention",
    title: "5. How long we keep information",
    intro:
      "We keep your information for as long as your account is active and as long as needed for accounting, tax and legal purposes. CLIENT INPUT REQUIRED: confirm exact retention periods.",
  },
  {
    id: "security",
    title: "6. How we protect information",
    points: [
      "Passwords are stored as secure hashes, and sign-in sessions use signed, HTTP-only cookies.",
      "Access to subscriber and health information is restricted to the account owner and authorised staff.",
      "Payment confirmations are cryptographically verified on our servers.",
      "No system is completely secure, so please keep your password private.",
    ],
  },
  {
    id: "rights",
    title: "7. Your choices and rights",
    points: [
      "You can view and update your details from your dashboard settings.",
      "You can ask us to access, correct or delete your personal information, or withdraw your consent, by contacting us below. Some records may need to be kept for legal or accounting reasons.",
      "You can ask us to stop non-essential messages at any time.",
    ],
  },
  {
    id: "children",
    title: "8. Children",
    intro:
      "Our service is intended for adults. If you are subscribing for a child, you are responsible for the information provided and for following any dietary advice from their doctor.",
  },
  {
    id: "changes",
    title: "9. Changes to this policy",
    intro: "We may update this policy from time to time. The latest version will always be available on this page.",
  },
  {
    id: "related",
    title: "10. Related policies",
    intro: (
      <>
        Please also read our{" "}
        <Link href="/cookies" className={legalInlineLinkClass}>
          Cookie Policy
        </Link>
        ,{" "}
        <Link href="/terms" className={legalInlineLinkClass}>
          Terms &amp; Conditions
        </Link>{" "}
        and{" "}
        <Link href="/refund-policy" className={legalInlineLinkClass}>
          Refund &amp; Pause Policy
        </Link>
        .
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalDocument
      title="Data Privacy Policy"
      intro="Humming Drops respects your privacy. This policy explains what personal information we collect, why we collect it and how it is used and protected."
      sections={SECTIONS}
      supportText="For privacy questions or to request access, correction or deletion of your data, contact us:"
    />
  );
}
