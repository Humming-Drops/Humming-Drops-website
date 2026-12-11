import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { BreakfastMenu } from "@/components/home/breakfast-menu";
import { MedCitySmilesSection } from "@/components/home/medcity-smiles-section";
import { MorningJourney } from "@/components/home/morning-journey";
import { PricingSection } from "@/components/home/pricing-section";
import { FAQSection } from "@/components/home/faq-section";
import { Audiences } from "@/components/sections/audiences";
import { Cooking } from "@/components/sections/cooking";
import { Vitals } from "@/components/sections/vitals";

const DESCRIPTION =
  "Your daily nutrition and wellness partner in Bangalore: freshly prepared breakfast bowls and oats meals at your door, MedCity Smiles mental wellness, and a free monthly health checkup.";

// Picks up edited website text; saving in the admin also refreshes it at once.
export const revalidate = 60;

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
      <Hero />
      <BreakfastMenu />
      <Cooking />
      <MorningJourney />
      <Audiences />
      <MedCitySmilesSection />
      <Vitals />
      <PricingSection />
      <FAQSection />
    </div>
  );
}
