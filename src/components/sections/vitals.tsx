import Link from "next/link";
import { CONFIRMED_VITALS_BENEFITS } from "@/types/health";

export const vitalsDefaults = {
  heading: "Your free monthly checkup",
  text: "Every subscriber gets three checks each month with MedCity Health Labs, at no extra cost.",
};

/** The three checks are confirmed business facts, so only the wording around them is editable. */
export function Vitals({
  cta = true,
  heading = vitalsDefaults.heading,
  text = vitalsDefaults.text,
}: {
  cta?: boolean;
  heading?: string;
  text?: string;
}) {
  return (
    <section id="vitals" aria-labelledby="vitals-heading" className="bg-emerald-950 py-24 text-white lg:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="vitals-heading" className="max-w-2xl font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.98]">
            {heading}
          </h2>
          <p className="max-w-sm leading-relaxed text-emerald-50">
            {text}
          </p>
        </div>
        <ul className="mt-14 grid gap-4 md:grid-cols-3">
          {CONFIRMED_VITALS_BENEFITS.map((v) => (
            <li key={v.metricName} className="settle rounded-3xl bg-white/10 p-8">
              <h3 className="font-display text-3xl text-lime">{v.metricName}</h3>
              <p className="mt-3 leading-relaxed text-emerald-50">{v.purpose}</p>
            </li>
          ))}
        </ul>
        {cta && (
          <Link href="/subscribe" className="btn-lime mt-12">
            Start your subscription
          </Link>
        )}
      </div>
    </section>
  );
}
