import React from "react";
import { HeartPulse, Stethoscope, Scale, Briefcase, Dumbbell } from "lucide-react";

/**
 * Target audiences requested by the client (2026-12-03). Copy deliberately avoids
 * treatment or cure claims — meals support habits; they do not replace medical care.
 */
const AUDIENCES = [
  {
    id: "40-plus",
    Icon: HeartPulse,
    title: "Adults above 40",
    copy: "Balanced, carefully planned breakfasts, plus a free monthly check of blood sugar, cholesterol and blood pressure.",
  },
  {
    id: "lifestyle",
    Icon: Stethoscope,
    title: "People managing lifestyle-related health concerns",
    copy: "Meals cooked with olive oil, natural ingredients and mild spices, and doctors and clinical nutritionists to talk to.",
  },
  {
    id: "preventive",
    Icon: Scale,
    title: "Balanced nutrition & preventive health",
    copy: "A steady daily routine of good food, with regular health checks to see how you are doing.",
  },
  {
    id: "professionals",
    Icon: Briefcase,
    title: "Working professionals & busy individuals",
    copy: "A ready breakfast at your door, so a rushed morning never means skipping the first meal of the day.",
  },
  {
    id: "students-fitness",
    Icon: Dumbbell,
    title: "Students & fitness enthusiasts",
    copy: "Wholesome bowls and oats meals that fit a consistent routine for study, training and recovery.",
  },
] as const;

export function WhoWeServe() {
  return (
    <section
      id="who-its-for"
      aria-labelledby="who-heading"
      className="py-16 sm:py-20 lg:py-24 bg-white border-b border-[#E3EFE5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10 sm:mb-12">
          <h2
            id="who-heading"
            className="font-display text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold text-[#132A1C] tracking-tight leading-[1.15]"
          >
            Who Humming Drops is for
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#405347] leading-relaxed">
            Different lives, the same goal: better everyday eating. Our carefully planned meals help you build better
            habits and meet your daily nutritional needs.
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {AUDIENCES.map(({ id, Icon, title, copy }) => (
            <li key={id} className="flex items-start gap-4 rounded-3xl bg-[#FCFDF9] border border-[#E3EFE5] p-5 sm:p-6">
              <span aria-hidden="true" className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </span>
              <span>
                <span className="block font-display font-bold text-[17px] text-[#132A1C] leading-snug">{title}</span>
                <span className="block mt-1.5 text-sm text-[#405347] leading-relaxed">{copy}</span>
              </span>
            </li>
          ))}
          <li className="flex items-center rounded-3xl bg-[#144518] text-white p-5 sm:p-6">
            <p className="text-sm leading-relaxed">
              <span className="block font-display font-bold text-[17px] mb-1.5">A note on health</span>
              Our meals are made to support healthy eating habits. They are not a medical treatment. If you have a
              medical condition, keep following your doctor&apos;s advice.
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
