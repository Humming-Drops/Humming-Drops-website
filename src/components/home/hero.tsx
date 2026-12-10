import Link from "next/link";
import Image from "next/image";
import { OFFICIAL_PLANS } from "@/types/plans";

export function Hero() {
  const from = OFFICIAL_PLANS.standard.monthlyPriceINR.toLocaleString("en-IN");

  return (
    <section aria-label="Welcome to Humming Drops" className="bg-paper">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-10 sm:px-8 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-2 lg:gap-16 lg:py-14">
        <div>
          <h1 className="font-display text-[clamp(2.75rem,6vw,4.75rem)] leading-[1.02] text-ink">
            A good breakfast, at your door every morning
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-body">
            Fresh bowls and oats from our Bangalore kitchen, with a free health checkup every month.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/subscribe" className="btn-papaya">
              Choose your plan
            </Link>
            <a href="#menu" className="btn-line">
              See what we cook
            </a>
          </div>
          <p className="mt-6 text-sm text-content-muted">
            From ₹{from} a month. Delivered by 7:30 AM, Monday to Saturday.
          </p>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-[999px] rounded-b-2xl bg-paper-deep lg:aspect-[5/6] lg:max-h-[640px]">
          <Image
            src="/images/stock/hero-breakfast.jpg"
            alt="Bowls of oats topped with fresh berries and kiwi on a breakfast table"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
