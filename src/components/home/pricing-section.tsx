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

/** `pageTitle` renders the heading as the page's h1 (used on /plans). */
export function PricingSection({ pageTitle = false }: { pageTitle?: boolean }) {
  const Heading = pageTitle ? "h1" : "h2";
  const PlanHeading = pageTitle ? "h2" : "h3";

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="bg-paper py-20 lg:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="text-center">
          <Heading id="pricing-heading" className="font-display text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.05] text-ink">
            Two simple monthly plans
          </Heading>
          <p className="mx-auto mt-4 max-w-md leading-relaxed text-body">
            Both include the same breakfast, delivered by 7:30 AM, Monday to Saturday.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {(["standard", "premium"] as PlanTier[]).map((tier) => {
            const plan = OFFICIAL_PLANS[tier];
            const premium = tier === "premium";
            return (
              <div key={tier} className={cn("settle flex flex-col rounded-xl border p-8 sm:p-10", premium ? "border-emerald-800 border-2" : "border-rule")}>
                <PlanHeading className="text-xl font-semibold tracking-tight text-ink">{plan.name}</PlanHeading>
                <p className="mt-1 text-sm text-content-muted">{PLANS[tier].summary}</p>
                <p className="mt-6 flex items-baseline gap-2 border-b border-rule pb-6">
                  <span className="text-5xl font-semibold tabular-nums tracking-tight text-ink">{inr(plan.monthlyPriceINR)}</span>
                  <span className="text-content-muted">a month</span>
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {PLANS[tier].lines.map((line) => (
                    <li key={line} className="flex items-start gap-3 leading-snug text-body">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-800" aria-hidden="true" />
                      {line}
                    </li>
                  ))}
                </ul>
                <Link href={`/subscribe?plan=${tier}`} className={cn("mt-9", premium ? "btn-papaya" : "btn-line")}>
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
