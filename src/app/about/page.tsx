import type { Metadata } from "next";
import { SitePage } from "@/components/builder/site-page";

// Picks up changes from the editor; publishing also refreshes the page at once.
export const revalidate = 60;

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Humming Drops is a Bangalore breakfast subscription, cooked at Berrybeats Cafe, with MedCity Smiles wellbeing and monthly health checks.",
};

export default function AboutPage() {
  return <SitePage page="about" />;
}
