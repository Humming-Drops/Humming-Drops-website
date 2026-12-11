import type { Metadata } from "next";
import { SitePage } from "@/components/builder/site-page";

// Picks up changes from the editor; publishing also refreshes the page at once.
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Contact Us & Bangalore Kitchen",
  description: "Message, call or email Humming Drops and MedCity Smiles in Bangalore.",
};

export default function ContactPage() {
  return <SitePage page="contact" />;
}
