import type { Metadata } from "next";
import { PricingSection } from "@/components/home/pricing-section";
import { FAQSection } from "@/components/home/faq-section";
import { PlanComparison } from "@/components/sections/plan-comparison";
import { NextSteps } from "@/components/sections/next-steps";

// Picks up edited website text; saving in the admin also refreshes it at once.
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Subscription Plans & Inclusions",
  description: "Humming Drops monthly breakfast plans: Standard at ₹3,500 and Premium at ₹4,000, delivered in Bangalore.",
};

export default function PlansPage() {
  return (
    <>
      <PricingSection pageTitle />
      <PlanComparison />
      <NextSteps />
      <FAQSection />
    </>
  );
}
