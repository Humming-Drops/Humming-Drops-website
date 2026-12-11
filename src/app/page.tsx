import type { Metadata } from "next";
import { SitePage } from "@/components/builder/site-page";

const DESCRIPTION =
  "Your daily nutrition and wellness partner in Bangalore: freshly prepared breakfast bowls and oats meals at your door, MedCity Smiles mental wellness, and a free monthly health checkup.";

// Picks up changes from the editor; publishing also refreshes the page at once.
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
  return <SitePage page="home" />;
}
