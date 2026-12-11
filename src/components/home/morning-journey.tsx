import { Pic, safeHref } from "@/components/builder/media";
import Link from "next/link";

export const journeyDefaults = {
  heading: "Your morning, sorted",
  steps: [
    { title: "Choose a plan", copy: "Register in a few minutes. We confirm your details on WhatsApp." },
    { title: "We cook at dawn", copy: "Your breakfast is made fresh at Berrybeats Cafe." },
    { title: "It reaches you by 7:30", copy: "Ready to eat, Monday to Saturday." },
  ],
  image: "/images/stock/about-meal.jpg",
  imageAlt: "An open breakfast box with upma, cut fruit, sprouts and oats (illustration)",
  buttonLabel: "Get started",
  buttonLink: "/subscribe",
};

export function MorningJourney(props: Partial<typeof journeyDefaults>) {
  const p = { ...journeyDefaults, ...props };
  return (
    <section id="journey" aria-labelledby="journey-heading" className="bg-sage">
      <div className="mx-auto grid max-w-[90rem] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <div>
          <h2 id="journey-heading" className="max-w-lg font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.98] text-ink">
            {p.heading}
          </h2>
          <ol className="mt-10 max-w-lg">
            {p.steps.map((step, i) => (
              <li key={i} className="border-t border-ink/20 py-6">
                <h3 className="font-display text-2xl text-ink">{step.title}</h3>
                <p className="mt-1 leading-relaxed text-body">{step.copy}</p>
              </li>
            ))}
          </ol>
          {p.buttonLabel && (
            <Link href={safeHref(p.buttonLink)} className="btn-papaya mt-4 !px-8">
              {p.buttonLabel}
            </Link>
          )}
        </div>
        <div className="settle relative aspect-[4/5] max-h-[720px] w-full overflow-hidden rounded-3xl">
          <Pic src={p.image} alt={p.imageAlt} sizes="(max-width: 1024px) 100vw, 50vw" />
        </div>
      </div>
    </section>
  );
}
