import React from "react";
import Link from "next/link";
import { Check, Sparkles, ArrowRight, PhoneCall, HeartPulse, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { OFFICIAL_PLANS, type PlanTier } from "@/types/plans";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function PricingSection() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="py-16 sm:py-20 lg:py-24 bg-[#F3F8F1] border-b border-[#E3EFE5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <h2
            id="pricing-heading"
            className="font-display text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold text-[#132A1C] tracking-tight leading-[1.15]"
          >
            Simple monthly plans
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#405347] leading-relaxed">
            Both plans include the same freshly prepared breakfast, doorstep delivery before 7:30 AM (closed Sundays),
            free MedCity Smiles membership and a free monthly health checkup.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto items-stretch">
          {(["standard", "premium"] as PlanTier[]).map((tier) => {
            const plan = OFFICIAL_PLANS[tier];
            const premium = tier === "premium";
            return (
              <div
                key={tier}
                className={cn(
                  "relative rounded-3xl p-6 sm:p-8 bg-white flex flex-col",
                  premium ? "border-2 border-amber-400 mt-3 md:mt-0" : "border border-[#DCE8DE]"
                )}
              >
                {premium && (
                  <span className="absolute -top-3.5 right-6 bg-amber-600 text-white font-extrabold text-xs px-4 py-1 rounded-full inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    Recommended
                  </span>
                )}
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#132A1C]">{plan.name}</h3>
                <p className="mt-1 text-sm text-[#4F6458]">{plan.tagline}</p>
                <p className="mt-5 pb-5 border-b border-[#E3EFE5] flex items-baseline gap-2">
                  <span className="font-sans text-4xl sm:text-5xl font-black text-[#132A1C] tabular-nums">
                    {inr(plan.monthlyPriceINR)}
                  </span>
                  <span className="text-sm font-semibold text-[#4F6458]">/ month</span>
                </p>

                <ul className="mt-5 space-y-3 text-sm text-[#405347] flex-1">
                  {premium && (
                    <li className="font-bold text-[#132A1C]">Everything in Standard, plus:</li>
                  )}
                  {premium &&
                    plan.premiumPerks?.map((perk) => (
                      <li key={perk} className="flex items-start gap-3 font-medium text-[#132A1C] bg-amber-50 p-2.5 rounded-2xl border border-amber-200">
                        <Sparkles className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  {!premium &&
                    plan.mealInclusions.map((inc) => (
                      <li key={inc.title} className="flex items-start gap-3">
                        <span aria-hidden="true" className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </span>
                        <span>
                          <strong className="text-[#132A1C]">{inc.title}</strong> — {inc.frequency}
                        </span>
                      </li>
                    ))}
                  {!premium &&
                    plan.communityAndHealthPerks.map((perk) => (
                      <li key={perk} className="flex items-start gap-3">
                        <span aria-hidden="true" className="w-5 h-5 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 shrink-0 mt-0.5">
                          <HeartPulse className="w-3.5 h-3.5" />
                        </span>
                        <span>{perk}</span>
                      </li>
                    ))}
                </ul>

                <Button
                  variant={premium ? "primary" : "secondary"}
                  size="lg"
                  asChild
                  className="mt-7 w-full justify-center"
                >
                  <Link href={`/subscribe?plan=${tier}`}>
                    <span>Subscribe to {plan.name}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            );
          })}
        </div>

        <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-white border border-[#E3EFE5] max-w-3xl mx-auto text-center">
          <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#132A1C]">Need help choosing?</h3>
          <p className="mt-2 text-sm text-[#405347] max-w-xl mx-auto leading-relaxed">
            Prefer to register over WhatsApp, or want to discuss a dietary need? Our Bangalore team is happy to help.
          </p>
          <div className="mt-4 flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-3">
            <Button variant="primary" size="md" asChild className="bg-[#0E7A3E] hover:bg-[#0B6A35]">
              <a href="https://wa.me/918618902810" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp: 8618902810</span>
              </a>
            </Button>
            <Button variant="secondary" size="md" asChild>
              <a href="tel:+918618902810">
                <PhoneCall className="w-4 h-4" aria-hidden="true" />
                <span>Call: 8618902810</span>
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
