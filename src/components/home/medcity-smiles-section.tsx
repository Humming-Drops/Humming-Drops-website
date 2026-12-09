import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Wind, Flower2, HeartHandshake, Users } from "lucide-react";

/**
 * MedCity Smiles on the homepage: the mental-wellness pillar of Humming Drops.
 * Focus areas requested by the client (2026-12-03): mental wellness, mindfulness,
 * meditation and emotional wellbeing. Session formats and schedules are not yet
 * confirmed, so copy describes the focus areas without promising specific programmes.
 */
const FOCUS_AREAS = [
  {
    id: "mindfulness",
    Icon: Wind,
    title: "Mindfulness",
    copy: "Simple, practical ways to slow down and stay present through a busy day.",
  },
  {
    id: "meditation",
    Icon: Flower2,
    title: "Meditation",
    copy: "Guided practices to help you build a calmer, steadier daily routine.",
  },
  {
    id: "emotional",
    Icon: HeartHandshake,
    title: "Emotional wellbeing",
    copy: "A safe, caring space to talk, reflect and look after how you feel.",
  },
  {
    id: "community",
    Icon: Users,
    title: "Supportive community",
    copy: "Connect with members, doctors and clinical nutritionists who care about your progress.",
  },
] as const;

export function MedCitySmilesSection() {
  return (
    <section
      id="medcity-smiles"
      data-theme="medcity"
      aria-labelledby="medcity-home-heading"
      className="py-16 sm:py-20 lg:py-28 bg-[#0D5049] text-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Copy */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="inline-flex items-center gap-3 rounded-2xl bg-white px-3 py-2">
              <span className="relative block h-9 w-24">
                <Image
                  src="/images/medcity-smiles-logo.png"
                  alt="MedCity Smiles"
                  fill
                  sizes="96px"
                  className="object-contain"
                />
              </span>
              <span className="text-xs font-bold text-[#0D5049]">Included free with every plan</span>
            </div>

            <h2
              id="medcity-home-heading"
              className="mt-6 font-display text-[clamp(1.9rem,4.4vw,3rem)] font-extrabold tracking-tight leading-[1.12]"
            >
              Care for your mind, every day
            </h2>
            <p className="mt-4 text-base sm:text-lg text-teal-50/90 leading-relaxed max-w-xl">
              Good food is only half of feeling well. MedCity Smiles is the mental wellness side of Humming Drops,
              built with MedCity Health Labs to support mindfulness, meditation and emotional wellbeing alongside
              your daily nutrition.
            </p>

            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
              {FOCUS_AREAS.map(({ id, Icon, title, copy }) => (
                <li key={id} className="flex items-start gap-3">
                  <span aria-hidden="true" className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-amber-300" />
                  </span>
                  <span>
                    <span className="block font-bold">{title}</span>
                    <span className="block mt-0.5 text-sm text-teal-50/85 leading-relaxed">{copy}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <Link
                href="/medcity-smiles"
                className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 rounded-full bg-white text-[#0D5049] font-extrabold hover:bg-teal-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D5049]"
              >
                <span>Explore MedCity Smiles</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/subscribe"
                className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 rounded-full border-2 border-white/50 text-white font-bold hover:border-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D5049]"
              >
                Join with a plan
              </Link>
            </div>
          </div>

          {/* Photos */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="grid grid-cols-5 gap-3 sm:gap-4">
              <div className="relative col-span-3 aspect-[4/5] rounded-3xl overflow-hidden bg-teal-900">
                <Image
                  src="/images/stock/wellness-meditation.jpg"
                  alt="A person meditating cross-legged on a mat outdoors (representative photo)"
                  fill
                  sizes="(max-width: 1024px) 60vw, 30vw"
                  className="object-cover object-[50%_60%]"
                />
              </div>
              <div className="col-span-2 flex flex-col gap-3 sm:gap-4">
                <div className="relative flex-1 rounded-3xl overflow-hidden bg-teal-900">
                  <Image
                    src="/images/stock/wellness-session.jpg"
                    alt="Two people in a calm one-to-one wellbeing conversation (representative photo)"
                    fill
                    sizes="(max-width: 1024px) 40vw, 20vw"
                    className="object-cover object-[35%_50%]"
                  />
                </div>
                <div className="rounded-3xl bg-[#E6F7F5] text-[#0D5049] p-4 sm:p-5">
                  <p className="font-display font-extrabold text-lg leading-tight">Free monthly checkup</p>
                  <p className="mt-1 text-xs sm:text-sm leading-snug">Blood sugar, cholesterol &amp; blood pressure</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
