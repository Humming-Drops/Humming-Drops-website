import type { Metadata } from "next";
import { PricingSection } from "@/components/home/pricing-section";
import { FAQSection } from "@/components/home/faq-section";

export const metadata: Metadata = {
  title: "Subscription Plans & Inclusions",
  description: "Humming Drops monthly breakfast plans: Standard at ₹3,500 and Premium at ₹4,000, delivered in Bangalore.",
};

export default function PlansPage() {
  return (
    <>
      <PricingSection pageTitle />
      <FAQSection />
    </>
  );
}
