import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { ThreePillars } from "@/components/home/three-pillars";
import { BreakfastMenu } from "@/components/home/breakfast-menu";
import { MedCitySmilesSection } from "@/components/home/medcity-smiles-section";
import { WhoWeServe } from "@/components/home/who-we-serve";
import { MorningJourney } from "@/components/home/morning-journey";
import { PricingSection } from "@/components/home/pricing-section";
import { FAQSection } from "@/components/home/faq-section";
import { ClosingCTA } from "@/components/home/closing-cta";

const DESCRIPTION =
  "Your daily nutrition and wellness partner in Bangalore: freshly prepared breakfast bowls and oats meals at your door, MedCity Smiles mental wellness, and a free monthly health checkup.";

export const metadata: Metadata = {
  title: "Humming Drops | Healthy Drops, Healthier you",
  description: DESCRIPTION,
  openGraph: {
    siteName: "Humming Drops",
    type: "website",
    locale: "en_IN",
    title: "Humming Drops | Healthy Drops, Healthier you",
    description: DESCRIPTION,
    images: ["/images/stock/hero-breakfast.jpg"],
  },
};

export default function HomePage() {
  return (
    <div className="w-full overflow-x-clip">
      {/* 1. Hero: breakfast-first, three pillars */}
      <Hero />

      {/* 2. Physical Nutrition · Mental Wellness · Preventive Health */}
      <ThreePillars />

      {/* 3. Breakfast menu: bowls & oats, how we cook */}
      <BreakfastMenu />

      {/* 4. MedCity Smiles: mental wellness (prominent) */}
      <MedCitySmilesSection />

      {/* 5. Who it's for */}
      <WhoWeServe />

      {/* 6. How it works: 3 steps */}
      <MorningJourney />

      {/* 7. Plans: Standard ₹3,500 & Premium ₹4,000 */}
      <PricingSection />

      {/* 8. FAQ */}
      <FAQSection />

      {/* 9. Final CTA + contact */}
      <ClosingCTA />
    </div>
  );
}
