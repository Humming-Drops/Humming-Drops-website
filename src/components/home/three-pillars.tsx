import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Soup, Brain, HeartPulse } from "lucide-react";

interface Pillar {
  id: string;
  number: string;
  title: string;
  lede: string;
  points: string[];
  href: string;
  linkLabel: string;
  Icon: React.ElementType;
  /** Tailwind classes for the accent colour of this pillar. */
  accent: { bar: string; iconWrap: string; check: string; link: string };
}

const PILLARS: Pillar[] = [
  {
    id: "nutrition",
    number: "01",
    title: "Physical Nutrition",
    lede: "A freshly prepared, carefully planned breakfast at your door, so good eating becomes a daily habit.",
    points: [
      "Rotating breakfast bowls and oats meals",
      "Cooked with olive oil, natural ingredients & mild spices",
      "Ready to eat, with no morning prep",
    ],
    href: "#menu",
    linkLabel: "See the menu",
    Icon: Soup,
    accent: {
      bar: "bg-emerald-600",
      iconWrap: "bg-emerald-50 border-emerald-200 text-emerald-700",
      check: "bg-emerald-100 text-emerald-700",
      link: "text-emerald-800 hover:text-emerald-950",
    },
  },
  {
    id: "mind",
    number: "02",
    title: "Mental Wellness",
    lede: "MedCity Smiles brings mindfulness, meditation and emotional wellbeing into your routine.",
    points: [
      "Free MedCity Smiles membership with every plan",
      "Mindfulness and meditation practices",
      "A caring, supportive community",
    ],
    href: "#medcity-smiles",
    linkLabel: "Discover MedCity Smiles",
    Icon: Brain,
    accent: {
      bar: "bg-[#156C63]",
      iconWrap: "bg-[#E6F7F5] border-teal-200 text-[#156C63]",
      check: "bg-teal-100 text-[#156C63]",
      link: "text-[#156C63] hover:text-[#0D5049]",
    },
  },
  {
    id: "health",
    number: "03",
    title: "Preventive Health",
    lede: "Keep an eye on the numbers that matter with MedCity Health Labs, before small issues become big ones.",
    points: [
      "Free monthly blood sugar, cholesterol & blood pressure checkup",
      "Community of doctors & clinical nutritionists",
      "Premium: discounts on selected MedCity Labs packages",
    ],
    href: "/medcity-smiles#vitals",
    linkLabel: "How the checkup works",
    Icon: HeartPulse,
    accent: {
      bar: "bg-sky-700",
      iconWrap: "bg-sky-50 border-sky-200 text-sky-700",
      check: "bg-sky-100 text-sky-700",
      link: "text-sky-800 hover:text-sky-950",
    },
  },
];

export function ThreePillars() {
  return (
    <section
      id="three-pillars"
      aria-labelledby="three-pillars-heading"
      className="py-16 sm:py-20 lg:py-24 bg-white border-b border-[#E3EFE5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10 sm:mb-14">
          <h2
            id="three-pillars-heading"
            className="font-display text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold text-[#132A1C] tracking-tight leading-[1.15]"
          >
            More than breakfast: a daily health partner
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#405347] leading-relaxed">
            Humming Drops brings together three things that work best together: good food, a calmer mind and
            regular health checks.
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-7">
          {PILLARS.map(({ id, number, title, lede, points, href, linkLabel, Icon, accent }) => (
            <li key={id} className="relative flex flex-col rounded-3xl bg-[#FCFDF9] border border-[#E3EFE5] p-6 sm:p-7 overflow-hidden">
              <span aria-hidden="true" className={`absolute top-0 left-0 right-0 h-1.5 ${accent.bar}`} />
              <div className="flex items-center justify-between">
                <span aria-hidden="true" className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${accent.iconWrap}`}>
                  <Icon className="w-6 h-6" />
                </span>
                <span className="font-display text-sm font-bold text-[#4F6458]">{number}</span>
              </div>
              <h3 className="mt-5 font-display text-xl sm:text-2xl font-extrabold text-[#132A1C]">{title}</h3>
              <p className="mt-2 text-[15px] text-[#405347] leading-relaxed">{lede}</p>
              <ul className="mt-5 space-y-2.5 flex-1">
                {points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm font-medium text-[#132A1C]">
                    <span aria-hidden="true" className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${accent.check}`}>
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={href}
                className={`mt-6 inline-flex items-center gap-1.5 min-h-[44px] font-bold text-sm rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${accent.link}`}
              >
                <span>{linkLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
