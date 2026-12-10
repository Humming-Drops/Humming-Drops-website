import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PhotoHero } from "@/components/layout/photo-hero";
import { Cooking } from "@/components/sections/cooking";
import { Audiences } from "@/components/sections/audiences";
import { OFFICIAL_CONTACT } from "@/lib/checkout-config";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Humming Drops is a Bangalore breakfast subscription, cooked at Berrybeats Cafe, with MedCity Smiles wellbeing and monthly health checks.",
};

const BELIEFS = [
  { title: "Nourishing the body", copy: "A breakfast cooked fresh each morning, so eating well is the easy choice." },
  { title: "Uplifting the mind", copy: "Mindfulness, meditation and emotional wellbeing through MedCity Smiles." },
  { title: "Building community", copy: "Members, doctors and clinical nutritionists looking out for each other." },
];

export default function AboutPage() {
  return (
    <div>
      <PhotoHero
        compact
        title="Good mornings, made easy"
        text="We started in Bangalore because looking after yourself shouldn't be a struggle."
        image="/images/stock/about-meal.jpg"
        alt="A wholesome bowl of greens, grains, chickpeas and vegetables (representative photo)"
      />

      <section aria-labelledby="story-heading" className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 lg:py-32">
        <h2 id="story-heading" className="max-w-4xl font-display text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.04] text-ink">
          We began with breakfast, then added care for your mind and a monthly health check.
        </h2>
        <ul className="mt-16 grid gap-x-8 gap-y-10 md:grid-cols-3">
          {BELIEFS.map((b) => (
            <li key={b.title} className="settle border-t border-ink/20 pt-6">
              <h3 className="font-display text-2xl text-ink">{b.title}</h3>
              <p className="mt-2 max-w-sm leading-relaxed text-body">{b.copy}</p>
            </li>
          ))}
        </ul>
      </section>

      <Cooking />
      <Audiences />

      <section aria-labelledby="kitchen-heading" className="bg-sage">
        <div className="mx-auto grid max-w-[90rem] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-28">
          <div>
            <h2 id="kitchen-heading" className="max-w-lg font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.98] text-ink">
              Our kitchen and partners
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-body">
              Every breakfast is cooked at {OFFICIAL_CONTACT.kitchenLocation}. Health checks and the MedCity Smiles
              community come from our partner, {OFFICIAL_CONTACT.partners.medCityLabs}.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/subscribe" className="btn-papaya !min-h-[52px] !px-8">
                Choose your plan
              </Link>
              <Link href="/contact" className="btn-line !min-h-[52px] !px-8">
                Talk to us
              </Link>
            </div>
          </div>
          <div className="settle relative aspect-[5/4] w-full overflow-hidden rounded-3xl">
            <Image src="/images/stock/olive-oil.jpg" alt="A glass bottle of olive oil beside fresh olives" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>
    </div>
  );
}
