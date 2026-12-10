import { Check, Minus } from "lucide-react";

const ROWS: { feature: string; standard: boolean; premium: boolean }[] = [
  { feature: "Freshly prepared breakfast every delivery day", standard: true, premium: true },
  { feature: "Rotating breakfast bowls and oats meals", standard: true, premium: true },
  { feature: "Doorstep delivery, Monday to Saturday", standard: true, premium: true },
  { feature: "MedCity Smiles community membership", standard: true, premium: true },
  { feature: "Free monthly blood sugar, cholesterol and blood pressure checks", standard: true, premium: true },
  { feature: "Access to doctors and clinical nutritionists", standard: true, premium: true },
  { feature: "Healthy Juice Drops by CARE by Berrybeats, on selected dates", standard: false, premium: true },
  { feature: "Discounts on selected MedCity Labs health packages", standard: false, premium: true },
];

const mark = (yes: boolean) => (
  <>
    {yes ? <Check className="mx-auto h-5 w-5 text-emerald-800" aria-hidden="true" /> : <Minus className="mx-auto h-5 w-5 text-content-muted" aria-hidden="true" />}
    <span className="sr-only">{yes ? "Included" : "Not included"}</span>
  </>
);

export function PlanComparison() {
  return (
    <section aria-labelledby="compare-heading" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <h2 id="compare-heading" className="text-center font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.98] text-ink">
          Compare in detail
        </h2>
        <table className="mt-12 w-full text-left">
          <thead>
            <tr className="border-b-2 border-ink/20">
              <th scope="col" className="py-4 pr-3 font-display text-lg text-ink">What you get</th>
              <th scope="col" className="w-20 py-4 text-center font-display text-lg text-ink sm:w-36">Standard</th>
              <th scope="col" className="w-20 py-4 text-center font-display text-lg text-ink sm:w-36">Premium</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.feature} className="border-b border-rule">
                <th scope="row" className="py-4 pr-3 font-normal leading-snug text-body">{row.feature}</th>
                <td className="py-4 text-center">{mark(row.standard)}</td>
                <td className="py-4 text-center">{mark(row.premium)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
