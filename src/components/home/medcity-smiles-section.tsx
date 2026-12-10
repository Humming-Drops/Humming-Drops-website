import Link from "next/link";
import Image from "next/image";

/**
 * Session formats and schedules are not yet confirmed, so the copy names the
 * focus areas without promising specific programmes.
 */
export function MedCitySmilesSection() {
  return (
    <section id="medcity-smiles" data-theme="medcity" aria-labelledby="medcity-home-heading" className="relative isolate flex min-h-[560px] items-center bg-[#0D5049] text-white">
      <Image
        src="/images/stock/wellness-meditation.jpg"
        alt="A person meditating cross-legged on a mat outdoors (representative photo)"
        fill
        sizes="100vw"
        className="-z-10 object-cover object-[50%_60%]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#06302b]/95 via-[#06302b]/70 to-transparent" />
      <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8">
        <div className="max-w-md">
          <h2 id="medcity-home-heading" className="font-display text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.05]">
            Care for your mind, too
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white">
            Every plan includes MedCity Smiles: mindfulness, meditation and doctors you can talk to.
          </p>
          <Link
            href="/medcity-smiles"
            className="mt-8 inline-flex min-h-[52px] items-center rounded-lg bg-white px-8 text-[15px] font-semibold text-[#0D5049] transition-colors hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D5049]"
          >
            Explore MedCity Smiles
          </Link>
        </div>
      </div>
    </section>
  );
}
