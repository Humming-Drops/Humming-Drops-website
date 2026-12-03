import React from "react";
import { ClipboardCheck, Soup, Sprout } from "lucide-react";

/** The client's three-step customer journey (2026-12-03). */
const JOURNEY_STEPS = [
  {
    number: "1",
    Icon: ClipboardCheck,
    title: "Choose your subscription",
    copy: "Pick Standard or Premium and register in a few minutes. Our team confirms your plan and delivery details with you.",
  },
  {
    number: "2",
    Icon: Soup,
    title: "Receive freshly prepared, nutritious meals",
    copy: "Your breakfast is prepared fresh each morning at Berrybeats Cafe and delivered to your door, ready to eat.",
  },
  {
    number: "3",
    Icon: Sprout,
    title: "Build healthier daily habits",
    copy: "Eat well every day, look after your mind with MedCity Smiles, and track your vitals with a free monthly checkup.",
  },
] as const;

export function MorningJourney() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="py-16 sm:py-20 lg:py-24 bg-mint border-b border-[#E2ECE4]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10 sm:mb-12">
          <h2
            id="journey-heading"
            className="font-display text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold text-ink tracking-tight leading-[1.15]"
          >
            How it works
          </h2>
          <p className="mt-4 text-base sm:text-lg text-body leading-relaxed">Three simple steps to a healthier routine.</p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-8">
          {JOURNEY_STEPS.map(({ number, Icon, title, copy }) => (
            <li key={number} className="relative rounded-3xl bg-white border border-[#E2ECE4] p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[#144518] text-white font-display font-extrabold flex items-center justify-center">
                  <span className="sr-only">Step </span>
                  {number}
                </span>
                <Icon className="w-6 h-6 text-emerald-700" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-xl font-extrabold text-ink leading-snug">{title}</h3>
              <p className="mt-2 text-[15px] text-body leading-relaxed">{copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
