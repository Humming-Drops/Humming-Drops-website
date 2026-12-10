import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CONFIRMED_VITALS_BENEFITS } from "@/types/health";

export const metadata: Metadata = {
  title: "MedCity Smiles | Mind & Community Wellness",
  description:
    "The mental wellness side of Humming Drops: mindfulness, meditation and emotional wellbeing, plus free monthly health checkups with MedCity Health Labs. Included with every plan.",
};

const FOCUS = [
  { title: "Mindfulness", copy: "Practical ways to slow down and stay present on a busy day." },
  { title: "Meditation", copy: "Guided practice for a calmer, steadier routine." },
  { title: "Emotional wellbeing", copy: "A caring space to talk, reflect and look after how you feel." },
  { title: "People who can help", copy: "A community of doctors and clinical nutritionists to ask." },
];

const heading = "font-display text-[clamp(1.9rem,3.6vw,2.75rem)] leading-tight text-teal-950";

export default function MedCitySmilesPage() {
  return (
    <div className="w-full flex-1 bg-paper" data-theme="medcity">
      <section aria-labelledby="medcity-title" className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div>
          <h1 id="medcity-title" className="font-display text-[clamp(2.5rem,5vw,4rem)] leading-[1.05] text-teal-950">
            Care for your mind, along with your breakfast
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-body">
            MedCity Smiles is our wellbeing community, run with MedCity Health Labs. It comes free with every plan.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/subscribe"
              className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-teal-700 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
            >
              Choose a plan
            </Link>
            <a
              href="#vitals"
              className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-teal-800/30 px-6 text-[15px] font-semibold text-teal-900 transition-colors hover:border-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
            >
              See the free checkup
            </a>
          </div>
        </div>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-[999px] rounded-b-2xl bg-teal-900 lg:aspect-[5/6] lg:max-h-[600px]">
          <Image
            src="/images/stock/wellness-meditation.jpg"
            alt="A person meditating cross-legged on a mat outdoors (representative photo)"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[50%_60%]"
          />
        </div>
      </section>

      <section id="why-medcity" aria-labelledby="focus-heading" className="relative bg-[#0D5049] py-16 text-white lg:py-20">
        <span id="pillars" className="pointer-events-none absolute left-0 top-0" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 id="focus-heading" className="font-display text-[clamp(1.9rem,3.6vw,2.75rem)] leading-tight">
            What it&apos;s about
          </h2>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {FOCUS.map((item) => (
              <li key={item.title} className="border-t border-white/30 pt-5">
                <h3 className="font-display text-2xl">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-teal-50">{item.copy}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-2xl text-sm text-teal-100">
            This is not a substitute for professional mental healthcare. If you need medical or mental health support,
            please see a qualified professional.
          </p>
        </div>
      </section>

      <section id="vitals" aria-labelledby="vitals-heading" className="py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 id="vitals-heading" className={heading}>
            Your free monthly checkup
          </h2>
          <dl className="mt-8 border-t border-rule">
            {CONFIRMED_VITALS_BENEFITS.map((v) => (
              <div key={v.metricName} className="grid gap-1 border-b border-rule py-5 sm:grid-cols-[14rem_1fr] sm:gap-6">
                <dt className="font-display text-xl text-teal-900">{v.metricName}</dt>
                <dd className="leading-relaxed text-body">{v.purpose}</dd>
              </div>
            ))}
          </dl>
          <Link href="/subscribe" className="btn-papaya mt-10">
            Start your subscription
          </Link>
        </div>
      </section>
    </div>
  );
}
