import type { Metadata } from "next";
import { SitePage } from "@/components/builder/site-page";

// Picks up changes from the editor; publishing also refreshes the page at once.
export const revalidate = 60;

export const metadata: Metadata = {
  title: "MedCity Smiles | Mind & Community Wellness",
  description:
    "The mental wellness community of Humming Drops: expert-led seminars, classes and live sessions, plus free monthly health checkups with MedCity Health Labs. Included with every plan.",
};

export default function MedCitySmilesPage() {
  return <SitePage page="medcity-smiles" />;
}
