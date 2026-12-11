import { LegalDocument, type LegalSection } from "@/components/layout/legal-document";

/**
 * Describes what the code actually stores (see src/lib/auth/session.ts and
 * cookie-banner.tsx). Update this if analytics or marketing tools are added.
 * CLIENT INPUT REQUIRED: legal review before launch.
 */
const SECTIONS: LegalSection[] = [
  {
    id: "what",
    title: "1. What cookies are",
    intro: "Cookies are small files a website saves in your browser, so it can remember things between pages and visits.",
  },
  {
    id: "essential",
    title: "2. Essential cookie",
    intro: "We set one cookie, and only when you sign in or create an account.",
    points: [
      "hd_session: keeps you signed in. It lasts up to 48 hours and is removed when you sign out.",
    ],
    outro: "The site cannot sign you in without it, so it cannot be switched off.",
  },
  {
    id: "storage",
    title: "3. Your cookie choice",
    intro: "We save your answer to the cookie notice in your browser's local storage, so we do not ask on every visit.",
  },
  {
    id: "optional",
    title: "4. Analytics and marketing",
    intro: "We do not use analytics, advertising or tracking cookies today. If we add any, they will stay off unless you allow them, and this page will list them.",
  },
  {
    id: "control",
    title: "5. Managing cookies",
    intro: "You can change your choice at any time with Cookie settings at the bottom of every page, or delete cookies in your browser settings.",
  },
];

export function Cookies({ inDialog = false }: { inDialog?: boolean }) {
  return (
    <LegalDocument
      inDialog={inDialog}
      title="Cookie Policy"
      intro="This policy explains the cookies Humming Drops uses and the choices you have."
      sections={SECTIONS}
      supportText="Questions about cookies or your information:"
    />
  );
}
