import type { Metadata } from "next";
import { RefundPolicy } from "@/content/legal/refund";

export const metadata: Metadata = {
  title: "Refund & Pause Policy",
  description:
    "Humming Drops refund policy: confirmed subscription payments are non-refundable. Customers may request an approved pause instead.",
};

export default function RefundPolicyPage() {
  return <RefundPolicy />;
}
