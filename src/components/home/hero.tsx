import Link from "next/link";
import Image from "next/image";
import { OFFICIAL_PLANS } from "@/types/plans";

export function Hero() {
  const from = OFFICIAL_PLANS.standard.monthlyPriceINR.toLocaleString("en-IN");

  return (
    <section aria-label="Welcome to Humming Drops" className="bg-emerald-800 text-white">
      <div className="grid lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <div className="flex flex-col justify-center px-5 py-14 sm:px-8 lg:py-16 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-12">
          <h1 className="max-w-[11ch] break-words font-display text-[clamp(3rem,7.4vw,6.25rem)] leading-[0.98]">
            Breakfast, fresh at your door
          </h1>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-emerald-50">
            Cooked each morning in Bangalore and delivered by 7:30.
          </p>
          <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-7">
            <Link href="/subscribe" className="btn-papaya !min-h-[56px] !px-8 !text-base focus-visible:ring-white focus-visible:ring-offset-emerald-800">
              Choose your plan
            </Link>
            <p className="text-emerald-50">
              From <span className="font-display text-2xl text-white">₹{from}</span> a month
            </p>
          </div>
        </div>
        <div className="relative min-h-[320px] sm:min-h-[420px]">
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
