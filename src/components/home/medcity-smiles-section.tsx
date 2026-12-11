import Link from "next/link";
import { Pic, safeHref } from "@/components/builder/media";

export const medcityTeaserDefaults = {
  heading: "Care for your mind, too",
  text: "Every plan includes MedCity Smiles: mindfulness, meditation, a free monthly health checkup and doctors you can talk to.",
  image: "/images/stock/wellness-meditation.jpg",
  imageAlt: "A woman meditating cross-legged on a mat in a park (illustration)",
  buttonLabel: "Explore MedCity Smiles",
  buttonLink: "/medcity-smiles",
};

/**
 * Session formats and schedules are not yet confirmed, so the copy names the
 * focus areas without promising specific programmes.
 */
export function MedCitySmilesSection(props: Partial<typeof medcityTeaserDefaults>) {
  const p = { ...medcityTeaserDefaults, ...props };
  return (
    <section id="medcity-smiles" data-theme="medcity" aria-labelledby="medcity-home-heading" className="bg-emerald-950 text-white">
      <div className="mx-auto grid max-w-[90rem] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <div className="settle relative order-2 aspect-[5/4] w-full overflow-hidden rounded-3xl lg:order-1">
          <Pic src={p.image} alt={p.imageAlt} sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-[50%_60%]" />
        </div>
        <div className="order-1 lg:order-2">
          <h2 id="medcity-home-heading" className="max-w-lg font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.98]">
            {p.heading}
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-emerald-50">
            {p.text}
          </p>
          {p.buttonLabel && (
            <Link href={safeHref(p.buttonLink)} className="btn-lime mt-9">
              {p.buttonLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
