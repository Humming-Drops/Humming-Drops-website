import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Subscribe | Daily Breakfast Plan",
  description: "Register for a daily breakfast plan in Bangalore: freshly prepared meals, MedCity Smiles and a free monthly health checkup.",
};

export default function SubscribeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
