import Link from "next/link";
import { PhotoHero } from "@/components/layout/photo-hero";
import { OFFICIAL_PLANS } from "@/types/plans";

export function Hero() {
  const from = OFFICIAL_PLANS.standard.monthlyPriceINR.toLocaleString("en-IN");

  return (
    <section aria-label="Welcome to Humming Drops">
      <PhotoHero
        title="Breakfast, made this morning"
        text={`Fresh bowls and oats, cooked in Bangalore and at your door by 7:30. From ₹${from} a month.`}
        image="/images/stock/hero-breakfast.jpg"
        alt="Bowls of oats topped with fresh berries and kiwi on a breakfast table"
      >
        <Link href="/subscribe" className="btn-lime w-full sm:w-auto">
          Choose your plan
        </Link>
      </PhotoHero>
    </section>
  );
}
