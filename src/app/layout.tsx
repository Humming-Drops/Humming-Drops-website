import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { BrandThemeProvider } from "@/components/theme/brand-provider";
import { AuthProvider } from "@/lib/auth/client";
import { AppShell } from "@/components/layout/app-shell";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// Soft serif chosen to sit with the curved lettering of the logo.
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  axes: ["SOFT", "opsz"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FBF8F0",
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://www.hummingdrops.com"),
  title: {
    template: "%s | Humming Drops",
    default: "Humming Drops | Healthy Drops, Healthier you",
  },
  description:
    "Your daily nutrition and wellness partner in Bangalore: freshly prepared breakfast meals at your door, MedCity Smiles mental wellness and free monthly health checkups, with Berrybeats Cafe and MedCity Health Labs.",
  keywords: [
    "Humming Drops",
    "Breakfast Subscription Bangalore",
    "Healthy Breakfast Delivery",
    "Oats Breakfast Bangalore",
    "Preventive Health",
    "MedCity Smiles",
    "Healthy Morning Breakfast",
    "Berrybeats Cafe",
  ],
  authors: [{ name: "Humming Drops" }],
  openGraph: {
    siteName: "Humming Drops",
    type: "website",
    locale: "en_IN",
    images: ["/images/stock/hero-breakfast.jpg"],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="humming" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="min-h-screen bg-canvas text-content-primary antialiased transition-brand">
        <AuthProvider>
          <BrandThemeProvider>
            <AppShell>{children}</AppShell>
          </BrandThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
