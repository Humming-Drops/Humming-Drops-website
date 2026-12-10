import Link from "next/link";
import Image from "next/image";
import { OFFICIAL_PLANS } from "@/types/plans";

export function Hero() {
  const from = OFFICIAL_PLANS.standard.monthlyPriceINR.toLocaleString("en-IN");
  const facts = [
    { value: "7:30 AM", label: "At your door by" },
    { value: "Mon to Sat", label: "Delivered" },
    { value: "Free", label: "Monthly health checkup" },
    { value: `₹${from}`, label: "A month, from" },
  ];

  return (
    <section aria-label="Welcome to Humming Drops">
      <div className="relative isolate flex min-h-[560px] items-end lg:h-[calc(100svh-5rem-7rem)] lg:max-h-[760px]">
        <Image
          src="/images/stock/hero-breakfast.jpg"
          alt="Bowls of oats topped with fresh berries and kiwi on a breakfast table"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/45 to-black/5" />
        <div className="mx-auto w-full max-w-7xl px-5 pb-12 pt-24 sm:px-8 lg:pb-16">
          <h1 className="max-w-[12ch] font-display text-[clamp(3rem,6.6vw,5.5rem)] leading-[1] text-white">
            Breakfast, made this morning
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-white">
            Fresh bowls and oats, cooked in Bangalore and brought to your door.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/subscribe" className="btn-papaya !min-h-[52px] !px-8 focus-visible:ring-white focus-visible:ring-offset-black">
              Choose your plan
            </Link>
            <a
              href="#menu"
              className="inline-flex min-h-[52px] items-center justify-center rounded-lg bg-white px-8 text-[15px] font-semibold text-ink transition-colors hover:bg-paper-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              See the menu
            </a>
          </div>
        </div>
      </div>

      <dl className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 lg:h-28 lg:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.label} className="flex flex-col-reverse justify-center border-b border-rule py-5 lg:border-b-0 lg:border-l lg:pl-8 lg:first:border-l-0 lg:first:pl-0">
            <dt className="text-sm text-content-muted">{fact.label}</dt>
            <dd className="text-2xl font-semibold tracking-tight text-ink">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
