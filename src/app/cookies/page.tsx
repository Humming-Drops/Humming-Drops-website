import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument, legalInlineLinkClass, type LegalSection } from "@/components/layout/legal-document";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How Humming Drops uses cookies on this website.",
};

/**
 * Reflects what the site sets today: a single essential sign-in session cookie (hd_session).
 * No analytics or advertising cookies are set by Humming Drops. If any are added later,
 * update this page and add a consent banner first.
 */
const SECTIONS: LegalSection[] = [
  {
    id: "what",
    title: "1. What are cookies?",
    intro:
      "Cookies are small text files stored on your device by your browser. They help websites remember you, for example to keep you signed in.",
  },
  {
    id: "use",
    title: "2. Cookies we use",
    intro: "At present Humming Drops uses only the following essential cookie:",
    points: [
      "hd_session: keeps you signed in to your account and dashboard. It is a signed, HTTP-only cookie, sent only to our website, and it expires automatically after a limited time or when you sign out.",
    ],
    outro:
      "This cookie is strictly necessary for the website to work, so it does not require consent. We do not use cookies for advertising or for tracking you across other websites.",
  },
  {
    id: "third",
    title: "3. Third-party services",
    points: [
      "Online payments are processed by our payment provider, which may set its own cookies on its checkout window. These are governed by the provider's own policy.",
      "Links to external sites such as Google Maps or WhatsApp open on those services, which have their own cookie policies.",
    ],
  },
  {
    id: "control",
    title: "4. Managing cookies",
    intro:
      "You can block or delete cookies in your browser settings. If you block the essential cookie you will not be able to sign in or use your dashboard.",
  },
  {
    id: "changes",
    title: "5. Changes to this policy",
    intro: (
      <>
        If we start using other cookies, such as analytics, we will update this page and ask for your consent where
        required. See also our{" "}
        <Link href="/privacy" className={legalInlineLinkClass}>
          Data Privacy Policy
        </Link>
        .
      </>
    ),
  },
];

export default function CookiePolicyPage() {
  return (
    <LegalDocument
      title="Cookie Policy"
      sections={SECTIONS}
      supportText="For questions about cookies or your data, contact us:"
    />
  );
}
