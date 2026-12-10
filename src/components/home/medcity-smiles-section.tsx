import Link from "next/link";
import Image from "next/image";

/**
 * Session formats and schedules are not yet confirmed, so the copy names the
 * focus areas without promising specific programmes.
 */
export function MedCitySmilesSection() {
  return (
    <section id="medcity-smiles" data-theme="medcity" aria-labelledby="medcity-home-heading" className="bg-emerald-950 text-white">
      <div className="mx-auto grid max-w-[90rem] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <div className="settle relative order-2 aspect-[5/4] w-full overflow-hidden rounded-3xl lg:order-1">
          <Image
            src="/images/stock/wellness-meditation.jpg"
            alt="A person meditating cross-legged on a mat outdoors (representative photo)"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[50%_60%]"
          />
        </div>
        <div className="order-1 lg:order-2">
          <h2 id="medcity-home-heading" className="max-w-lg font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.98]">
            Care for your mind, too
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-emerald-50">
            Every plan includes MedCity Smiles: mindfulness, meditation, a free monthly health checkup and doctors you
            can talk to.
          </p>
          <Link href="/medcity-smiles" className="btn-lime mt-9">
            Explore MedCity Smiles
          </Link>
        </div>
      </div>
    </section>
  );
}
