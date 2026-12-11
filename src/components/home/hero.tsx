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
        alt="A breakfast table with a bowl of oats and fruit, vegetable upma and fresh papaya (illustration)"
      >
        <Link href="/subscribe" className="btn-lime w-full sm:w-auto">
          Choose your plan
        </Link>
      </PhotoHero>
    </section>
  );
}
