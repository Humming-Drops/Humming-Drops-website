import Link from "next/link";
import { OFFICIAL_PLANS, type PlanTier } from "@/types/plans";
import { Drop } from "@/components/ui/drop";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const INCLUDED: Record<PlanTier, string[]> = {
  standard: ["Fresh breakfast every delivery day", "MedCity Smiles membership", "Free monthly health checkup"],
  premium: ["Everything in Standard", "Healthy Juice Drops by CARE by Berrybeats, on selected dates", "Discounts on selected MedCity Labs packages"],
};

/** `pageTitle` renders the heading as the page's h1 (used on /plans). */
export function PricingSection({ pageTitle = false }: { pageTitle?: boolean }) {
  const Heading = pageTitle ? "h1" : "h2";
  const PlanHeading = pageTitle ? "h2" : "h3";

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="bg-paper py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Heading id="pricing-heading" className="font-display text-[clamp(1.9rem,3.6vw,2.75rem)] leading-tight text-ink">
          Two monthly plans
        </Heading>
        <p className="mt-3 max-w-xl leading-relaxed text-body">
          Same fresh breakfast on both, delivered by 7:30 AM, Monday to Saturday.
        </p>

        <div className="mt-10 grid overflow-hidden rounded-2xl border border-rule md:grid-cols-2">
          {(["standard", "premium"] as PlanTier[]).map((tier) => {
            const plan = OFFICIAL_PLANS[tier];
            const premium = tier === "premium";
            return (
              <div key={tier} className={`flex flex-col p-7 sm:p-9 ${premium ? "bg-emerald-800 text-white" : "bg-white text-ink"}`}>
                <PlanHeading className="font-display text-2xl">{plan.name}</PlanHeading>
                <p className="mt-3 flex items-baseline gap-1.5">
                  <span className="font-display text-5xl tabular-nums">{inr(plan.monthlyPriceINR)}</span>
                  <span className={premium ? "text-emerald-100" : "text-content-muted"}>a month</span>
                </p>
                <ul className="mt-7 flex-1 space-y-3">
                  {INCLUDED[tier].map((line) => (
                    <li key={line} className="flex items-start gap-3 leading-snug">
                      <Drop className={`mt-1 h-3.5 w-2.5 shrink-0 ${premium ? "text-amber-300" : "text-papaya"}`} />
                      {line}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/subscribe?plan=${tier}`}
                  className={
                    premium
                      ? "btn-papaya mt-8 focus-visible:ring-white focus-visible:ring-offset-emerald-800"
                      : "btn-line mt-8"
                  }
                >
                  Subscribe to {plan.name}
                </Link>
              </div>
            );
          })}
        </div>

        <p className="mt-5 text-sm text-content-muted">
          Questions first?{" "}
          <a href="https://wa.me/918618902810" target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-800 underline underline-offset-4">
            Message us on WhatsApp
          </a>
        </p>
      </div>
    </section>
  );
}
