import type { Metadata } from "next";
import { Privacy } from "@/content/legal/privacy";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Humming Drops handles subscriber information.",
};

export default function PrivacyPage() {
  return <Privacy />;
}
