import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Soup, Brain, HeartPulse } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { OFFICIAL_CONTACT } from "@/lib/checkout-config";

export const metadata: Metadata = {
  title: "About Us | Our Vision",
  description:
    "Humming Drops is a Bangalore daily health partner: freshly prepared breakfast, MedCity Smiles mental wellness and preventive health checkups, with Berrybeats Cafe and MedCity Health Labs.",
};

const MISSION = [
  {
    Icon: Soup,
    title: "Physical nutrition",
    copy: "Freshly prepared breakfast bowls and oats meals, cooked with olive oil, natural ingredients and mild spices, so eating well becomes the easy choice.",
  },
  {
    Icon: Brain,
    title: "Mental wellness",
    copy: "Through MedCity Smiles, we make room for mindfulness, meditation and emotional wellbeing in everyday life.",
  },
  {
    Icon: HeartPulse,
    title: "Preventive health",
    copy: "A free monthly checkup of blood sugar, cholesterol and blood pressure, with doctors and clinical nutritionists in our community.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-canvas min-h-[calc(100vh-4rem)] border-b border-line-subtle">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 space-y-12 sm:space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
          <div className="md:col-span-7 space-y-4">
            <Badge variant="brand" size="md">
              About Humming Drops
            </Badge>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-content-primary tracking-tight leading-tight">
              Your daily health partner
            </h1>
            <p className="text-base sm:text-lg text-content-secondary leading-relaxed">
              Humming Drops started in Bangalore with a simple belief: looking after your health should not be a
              struggle. We began with fresh morning nutrition, and today we are building something bigger: a daily
              partner for your body, your mind and your long-term health.
            </p>
            <p className="font-display text-lg font-bold text-brand-primary">
              Nourishing the Body. Uplifting the Mind. Building a Happier Community.
            </p>
          </div>
          <div className="md:col-span-5">
            <div className="relative aspect-[4/5] max-h-[460px] w-full rounded-3xl overflow-hidden bg-mint">
              <Image
                src="/images/stock/about-meal.jpg"
                alt="A wholesome bowl of greens, grains, chickpeas and vegetables (representative photo)"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-content-primary">Why we exist</h2>
            <p className="text-sm sm:text-base text-content-secondary leading-relaxed">
              Busy lives make it hard to eat well consistently, to make time for your mind, and to keep an eye on your
              health before problems appear. Humming Drops brings all three together in one simple monthly plan.
            </p>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {MISSION.map(({ Icon, title, copy }) => (
              <li key={title} className="p-6 rounded-3xl bg-surface border border-line-subtle space-y-3">
                <span aria-hidden="true" className="w-11 h-11 rounded-2xl bg-brand-subtle text-brand-primary flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-content-primary">{title}</h3>
                <p className="text-sm text-content-secondary leading-relaxed">{copy}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-forest-800 via-forest-900 to-emerald-950 text-white space-y-4">
          <h2 className="font-display text-2xl font-bold">Kitchen base &amp; partners</h2>
          <p className="text-sm sm:text-base text-emerald-50/90 max-w-2xl leading-relaxed">
            Every breakfast is prepared fresh each morning at our operational base,{" "}
            <strong className="text-white">{OFFICIAL_CONTACT.kitchenLocation}</strong>. With{" "}
            <strong className="text-white">{OFFICIAL_CONTACT.partners.medCityLabs}</strong>, every plan includes free
            monthly health checkups and MedCity Smiles membership for your mental wellbeing.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <Button variant="secondary" size="lg" asChild className="bg-white text-forest-900 hover:bg-emerald-50 border-transparent">
              <Link href="/subscribe">
                <span>Choose Your Plan</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="bg-transparent text-white border-white/50 hover:border-white hover:bg-white/10">
              <Link href="/medcity-smiles">Explore MedCity Smiles</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
