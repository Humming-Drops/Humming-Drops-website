import Link from "next/link";
import { PhotoHero } from "@/components/layout/photo-hero";
import { getSiteText } from "@/lib/site-text-storage";

export async function Hero() {
  const { heroTitle, heroText } = await getSiteText();

  return (
    <section aria-label="Welcome to Humming Drops">
      <PhotoHero
        title={heroTitle}
        text={heroText}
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
