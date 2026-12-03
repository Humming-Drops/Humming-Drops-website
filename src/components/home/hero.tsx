"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowDown, ChevronRight, Clock, Soup, Brain, HeartPulse } from "lucide-react";
import { DoodleSquiggle } from "@/components/ui/doodles";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

/** The three pillars of the 2026-12 repositioning, shown as a compact trust row. */
const HERO_PILLARS = [
  {
    id: "nutrition",
    title: "Physical Nutrition",
    subtitle: "Fresh breakfast meals",
    iconBg: "bg-emerald-50 border-emerald-200",
    iconColor: "text-emerald-700",
    Icon: Soup,
  },
  {
    id: "mind",
    title: "Mental Wellness",
    subtitle: "MedCity Smiles",
    iconBg: "bg-teal-50 border-teal-200",
    iconColor: "text-teal-700",
    Icon: Brain,
  },
  {
    id: "health",
    title: "Preventive Health",
    subtitle: "Free monthly checkup",
    iconBg: "bg-sky-50 border-sky-200",
    iconColor: "text-sky-700",
    Icon: HeartPulse,
  },
] as const;

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Welcome to Humming Drops"
      className="relative overflow-hidden bg-[#FCFDF9] lg:min-h-[min(780px,calc(100svh-4.25rem))] flex flex-col lg:flex-row items-stretch"
    >
      {/* Photo: right on desktop, top on mobile */}
      <div className="relative w-full lg:absolute lg:right-0 lg:top-0 lg:bottom-0 lg:w-[52%] h-[38svh] min-h-[260px] max-h-[460px] sm:h-[46svh] lg:h-full lg:max-h-none overflow-hidden bg-mint rounded-b-[28px] lg:rounded-none">
        <Image
          src="/images/stock/hero-breakfast.jpg"
          alt="Bowls of oats topped with fresh berries and kiwi on a breakfast table"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 52vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent lg:hidden pointer-events-none" />

        <div className="absolute top-4 right-4 sm:top-6 sm:right-6 hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/95 border border-white/60 shadow-[0_8px_20px_rgba(0,0,0,0.12)] text-xs font-bold text-[#132A1C]">
          <Clock className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
          <span>Doorstep Delivery by 7:30 AM</span>
        </div>
      </div>

      {/* Copy panel */}
      <div className="relative z-10 w-full lg:w-[50%] bg-[#FCFDF9] flex flex-col justify-center px-5 sm:px-8 lg:pl-10 lg:pr-14 pt-7 pb-8 lg:py-12 -mt-5 lg:mt-0 rounded-t-[28px] lg:rounded-none">
        <motion.div
          className="max-w-[560px] w-full mx-auto lg:mr-0 lg:ml-auto space-y-5 sm:space-y-6"
          variants={shouldReduceMotion ? undefined : staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            variants={shouldReduceMotion ? undefined : fadeInUp}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold"
          >
            Your daily nutrition &amp; wellness partner · Bangalore
          </motion.p>

          <motion.h1
            variants={shouldReduceMotion ? undefined : fadeInUp}
            className="font-display text-[2.2rem] sm:text-5xl lg:text-[3.1rem] xl:text-[3.5rem] font-extrabold tracking-tight leading-[1.1] text-[#132A1C]"
          >
            A wholesome breakfast,{" "}
            <span className="relative inline-block pb-3 text-emerald-700">
              every morning.
              <DoodleSquiggle
                className="absolute -bottom-[6px] left-0 w-full h-3 pointer-events-none stroke-[3.5]"
                color="#FBBF24"
              />
            </span>
          </motion.h1>

          <motion.p
            variants={shouldReduceMotion ? undefined : fadeInUp}
            className="text-base sm:text-lg text-[#405347] leading-relaxed"
          >
            Freshly prepared breakfast bowls and oats meals, cooked with olive oil, natural ingredients and mild
            spices, delivered to your door. Every plan also includes MedCity Smiles for your mental wellbeing and a
            free monthly health checkup.
          </motion.p>

          <motion.div variants={shouldReduceMotion ? undefined : fadeInUp} className="space-y-3 pt-1">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                href="/subscribe"
                className="w-full sm:w-auto min-h-[50px] inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-emerald-700 text-white font-bold text-base shadow-[0_10px_26px_rgba(21,128,61,0.28)] hover:bg-emerald-800 transition-colors duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
              >
                <span>Choose Your Plan</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </Link>

              <a
                href="#menu"
                className="w-full sm:w-auto min-h-[50px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border-2 border-emerald-700/30 bg-white text-emerald-800 font-bold text-base hover:bg-emerald-50 hover:border-emerald-700 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
              >
                <span>See the breakfast menu</span>
                <ArrowDown className="w-4 h-4 text-emerald-700" aria-hidden="true" />
              </a>
            </div>
            <p className="text-sm font-semibold text-[#405347]">
              Plans from <span className="text-emerald-800">₹3,500/month</span> · Pause or cancel anytime
            </p>
          </motion.div>

          <motion.ul
            variants={shouldReduceMotion ? undefined : fadeInUp}
            aria-label="Our three pillars"
            className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-4 border-t border-[#E3EFE5]"
          >
            {HERO_PILLARS.map(({ id, title, subtitle, iconBg, iconColor, Icon }) => (
              <li key={id} className="flex items-center gap-2.5 bg-white border border-[#E3EFE5] px-3 py-2.5 rounded-2xl">
                <span aria-hidden="true" className={`w-8 h-8 rounded-xl border ${iconBg} flex items-center justify-center shrink-0`}>
                  <Icon className={`w-4 h-4 ${iconColor}`} />
                </span>
                <span className="min-w-0 leading-snug">
                  <span className="block font-bold text-[13px] text-[#132A1C]">{title}</span>
                  <span className="block text-xs text-[#4F6458]">{subtitle}</span>
                </span>
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}
