import Link from "next/link";
import { Check } from "lucide-react";
import { OFFICIAL_PLANS, type PlanTier } from "@/types/plans";
import { cn } from "@/lib/utils";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const PLANS: Record<PlanTier, { summary: string; lines: string[] }> = {
  standard: {
    summary: "Breakfast and your monthly checkup.",
    lines: ["Fresh breakfast every delivery day", "MedCity Smiles membership", "Free monthly health checkup"],
  },
  premium: {
    summary: "Adds juices and lab discounts.",
    lines: ["Everything in Standard", "Healthy Juice Drops by CARE by Berrybeats, on selected dates", "Discounts on selected MedCity Labs packages"],
  },
};

export const pricingDefaults = {
  heading: "Two simple monthly plans",
  text: "Both include the same breakfast, delivered by 7:30 AM, Monday to Saturday.",
};

/** `pageTitle` renders the heading as the page's h1 (used on /plans). Prices come from the plan list, not the editor. */
export function PricingSection({
  pageTitle = false,
  heading = pricingDefaults.heading,
  text = pricingDefaults.text,
}: {
  pageTitle?: boolean;
  heading?: string;
  text?: string;
}) {
  // Named so the local `Heading` element below stays readable.
  const Heading = pageTitle ? "h1" : "h2";
  const PlanHeading = pageTitle ? "h2" : "h3";

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="py-24 lg:py-36">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="text-center">
          <Heading id="pricing-heading" className="font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.98] text-ink">
            {heading}
          </Heading>
          <p className="mx-auto mt-4 max-w-md leading-relaxed text-body">
            {text}
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {(["standard", "premium"] as PlanTier[]).map((tier) => {
            const plan = OFFICIAL_PLANS[tier];
            const premium = tier === "premium";
            return (
              <div key={tier} className={cn("settle flex flex-col rounded-3xl p-8 sm:p-10", premium ? "bg-emerald-800 text-white" : "bg-white text-ink")}>
                <PlanHeading className="font-display text-3xl">{plan.name}</PlanHeading>
                <p className={cn("mt-1", premium ? "text-emerald-100" : "text-content-muted")}>{PLANS[tier].summary}</p>
                <p className={cn("mt-8 flex items-baseline gap-2 border-b pb-8", premium ? "border-white/20" : "border-rule")}>
                  <span className="font-display text-6xl tabular-nums">{inr(plan.monthlyPriceINR)}</span>
                  <span className={premium ? "text-emerald-100" : "text-content-muted"}>a month</span>
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {PLANS[tier].lines.map((line) => (
                    <li key={line} className={cn("flex items-start gap-3 leading-snug", premium ? "text-white" : "text-body")}>
                      <Check className={cn("mt-0.5 h-4 w-4 shrink-0", premium ? "text-lime" : "text-emerald-800")} aria-hidden="true" />
                      {line}
                    </li>
                  ))}
                </ul>
                <Link href={`/subscribe?plan=${tier}`} className={cn("mt-10", premium ? "btn-lime" : "btn-papaya !min-h-[52px]")}>
                  Choose {plan.name}
                </Link>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-content-muted">
          Questions first?{" "}
          <a href="https://wa.me/918618902810" target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-800 underline underline-offset-4">
            Message us on WhatsApp
          </a>
        </p>
      </div>
    </section>
  );
}
