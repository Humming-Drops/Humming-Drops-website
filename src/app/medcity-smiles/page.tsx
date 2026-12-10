import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PhotoHero } from "@/components/layout/photo-hero";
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

export default function MedCitySmilesPage() {
  return (
    <div className="w-full flex-1" data-theme="medcity">
      <PhotoHero
        compact
        title="Care for your mind"
        text="MedCity Smiles is our wellbeing community, run with MedCity Health Labs. It comes free with every plan."
        image="/images/stock/wellness-meditation.jpg"
        alt="A person meditating cross-legged on a mat outdoors (representative photo)"
        position="object-[50%_55%]"
      >
        <Link href="/subscribe" className="btn-lime w-full sm:w-auto">
          Choose a plan
        </Link>
      </PhotoHero>

      <section id="why-medcity" aria-labelledby="focus-heading" className="relative py-24 lg:py-32">
        <span id="pillars" className="pointer-events-none absolute left-0 top-0" aria-hidden="true" />
        <div className="mx-auto grid max-w-[90rem] gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 id="focus-heading" className="font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.98] text-ink">
              What it&apos;s about
            </h2>
            <div className="settle relative mt-10 aspect-[5/4] overflow-hidden rounded-3xl">
              <Image
                src="/images/stock/wellness-session.jpg"
                alt="Two people in a calm one-to-one wellbeing conversation (representative photo)"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:pt-4">
            <ul>
              {FOCUS.map((item) => (
                <li key={item.title} className="border-t border-ink/20 py-8">
                  <h3 className="font-display text-3xl text-ink">{item.title}</h3>
                  <p className="mt-2 max-w-md leading-relaxed text-body">{item.copy}</p>
                </li>
              ))}
            </ul>
            <p className="max-w-md text-sm text-content-muted">
              This is not a substitute for professional mental healthcare. If you need medical or mental health support,
              please see a qualified professional.
            </p>
          </div>
        </div>
      </section>

      <section id="vitals" aria-labelledby="vitals-heading" className="bg-emerald-950 py-24 text-white lg:py-32">
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
          <h2 id="vitals-heading" className="max-w-2xl font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.98]">
            Your free monthly checkup
          </h2>
          <ul className="mt-14 grid gap-4 md:grid-cols-3">
            {CONFIRMED_VITALS_BENEFITS.map((v) => (
              <li key={v.metricName} className="settle rounded-3xl bg-white/10 p-8">
                <h3 className="font-display text-3xl text-lime">{v.metricName}</h3>
                <p className="mt-3 leading-relaxed text-emerald-50">{v.purpose}</p>
              </li>
            ))}
          </ul>
          <Link href="/subscribe" className="btn-lime mt-12">
            Start your subscription
          </Link>
        </div>
      </section>
    </div>
  );
}
