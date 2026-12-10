import Link from "next/link";
import Image from "next/image";

/**
 * Session formats and schedules are not yet confirmed, so the copy names the
 * focus areas without promising specific programmes.
 */
export function MedCitySmilesSection() {
  return (
    <section id="medcity-smiles" data-theme="medcity" aria-labelledby="medcity-home-heading" className="bg-[#0D5049] text-white">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
        <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[520px]">
          <Image
            src="/images/stock/wellness-meditation.jpg"
            alt="A person meditating cross-legged on a mat outdoors (representative photo)"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[50%_60%]"
          />
        </div>
        <div className="flex flex-col justify-center px-5 py-14 sm:px-8 lg:px-16">
          <span className="relative block h-16 w-36 rounded-lg bg-white">
            <Image src="/images/medcity-smiles-logo.png" alt="MedCity Smiles" fill sizes="144px" className="object-contain p-2" />
          </span>
          <h2 id="medcity-home-heading" className="mt-8 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] leading-tight">
            Care for your mind too
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-teal-50/90">
            Every plan includes free membership of MedCity Smiles: mindfulness, meditation and emotional wellbeing,
            with doctors and clinical nutritionists to talk to.
          </p>
          <Link
            href="/medcity-smiles"
            className="mt-8 inline-flex min-h-[48px] w-fit items-center rounded-lg bg-white px-6 text-[15px] font-semibold text-[#0D5049] transition-colors hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D5049]"
          >
            Explore MedCity Smiles
          </Link>
        </div>
      </div>
    </section>
  );
}
