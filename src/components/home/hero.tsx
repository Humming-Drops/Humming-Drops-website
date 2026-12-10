import Link from "next/link";
import Image from "next/image";
import { OFFICIAL_PLANS } from "@/types/plans";

export function Hero() {
  const from = OFFICIAL_PLANS.standard.monthlyPriceINR.toLocaleString("en-IN");

  return (
    <section aria-label="Welcome to Humming Drops" className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="relative isolate flex min-h-[580px] items-end overflow-hidden rounded-3xl lg:h-[calc(100svh-7rem)] lg:max-h-[820px]">
        <Image
          src="/images/stock/hero-breakfast.jpg"
          alt="Bowls of oats topped with fresh berries and kiwi on a breakfast table"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/35 to-black/0" />
        <div className="flex w-full flex-col gap-8 p-6 sm:p-10 lg:flex-row lg:items-end lg:justify-between lg:p-14">
          <h1 className="max-w-[11ch] font-display text-[clamp(3.25rem,8vw,7.25rem)] leading-[0.92] text-white">
            Breakfast, made this morning
          </h1>
          <div className="max-w-sm lg:pb-2">
            <p className="text-lg leading-snug text-white">
              Fresh bowls and oats, cooked in Bangalore and at your door by 7:30. From ₹{from} a month.
            </p>
            <Link href="/subscribe" className="btn-lime mt-6 w-full sm:w-auto">
              Choose your plan
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
