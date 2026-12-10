import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { OFFICIAL_CONTACT } from "@/lib/checkout-config";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Humming Drops is a Bangalore breakfast subscription, cooked at Berrybeats Cafe, with MedCity Smiles wellbeing and monthly health checks.",
};

export default function AboutPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div>
          <h1 className="font-display text-[clamp(2.5rem,5vw,4rem)] leading-[1.05] text-ink">
            Looking after yourself shouldn&apos;t be a struggle
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-body">
            That belief started Humming Drops in Bangalore. We began with a fresh breakfast each morning, and added care
            for your mind and a monthly health check, so all three come in one plan.
          </p>
          <p className="mt-4 max-w-lg leading-relaxed text-body">
            Breakfast is cooked at {OFFICIAL_CONTACT.kitchenLocation}. Health checks and the MedCity Smiles community
            come from our partner, {OFFICIAL_CONTACT.partners.medCityLabs}.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/subscribe" className="btn-papaya">
              Choose your plan
            </Link>
            <Link href="/contact" className="btn-line">
              Talk to us
            </Link>
          </div>
        </div>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-[999px] rounded-b-2xl bg-paper-deep lg:aspect-[5/6] lg:max-h-[620px]">
          <Image
            src="/images/stock/about-meal.jpg"
            alt="A wholesome bowl of greens, grains, chickpeas and vegetables (representative photo)"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
      <p className="border-y border-rule bg-paper-deep px-5 py-10 text-center font-display text-2xl text-emerald-800 sm:text-3xl">
        Nourishing the body, uplifting the mind, building a happier community
      </p>
    </div>
  );
}
