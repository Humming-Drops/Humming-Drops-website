import type { Metadata } from "next";
import { SitePage } from "@/components/builder/site-page";

// Picks up changes from the editor; publishing also refreshes the page at once.
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Subscription Plans & Inclusions",
  description: "Humming Drops monthly breakfast plans: Standard at ₹3,500 and Premium at ₹4,000, delivered in Bangalore.",
};

export default function PlansPage() {
  return <SitePage page="plans" />;
}
