import type { Metadata } from "next";
import { Terms } from "@/content/legal/terms";

export const metadata: Metadata = {
  title: "Subscription Terms & Conditions",
  description: "Terms & Conditions for Humming Drops subscriptions, deliveries, pauses, payments and add-ons.",
};

export default function TermsPage() {
  return <Terms />;
}
