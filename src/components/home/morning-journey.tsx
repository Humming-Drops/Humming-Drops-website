import Image from "next/image";
import Link from "next/link";

const STEPS = [
  { title: "Choose a plan", copy: "Register in a few minutes. We confirm your details on WhatsApp." },
  { title: "We cook at dawn", copy: "Your breakfast is made fresh at Berrybeats Cafe." },
  { title: "It reaches you by 7:30", copy: "Ready to eat, Monday to Saturday." },
] as const;

export function MorningJourney() {
  return (
    <section id="journey" aria-labelledby="journey-heading" className="bg-sage">
      <div className="mx-auto grid max-w-[90rem] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <div>
          <h2 id="journey-heading" className="max-w-lg font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.98] text-ink">
            Your morning, sorted
          </h2>
          <ol className="mt-10 max-w-lg">
            {STEPS.map((step) => (
              <li key={step.title} className="border-t border-ink/20 py-6">
                <h3 className="font-display text-2xl text-ink">{step.title}</h3>
                <p className="mt-1 leading-relaxed text-body">{step.copy}</p>
              </li>
            ))}
          </ol>
          <Link href="/subscribe" className="btn-papaya mt-4 !px-8">
            Get started
          </Link>
        </div>
        <div className="settle relative aspect-[4/5] max-h-[720px] w-full overflow-hidden rounded-3xl">
          <Image
            src="/images/stock/about-meal.jpg"
            alt="A wholesome bowl of greens, grains, chickpeas and vegetables (representative photo)"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
