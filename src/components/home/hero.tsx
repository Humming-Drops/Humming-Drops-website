import Link from "next/link";
import { PhotoHero } from "@/components/layout/photo-hero";
import { safeHref } from "@/components/builder/media";

export const heroDefaults = {
  title: "Breakfast, made this morning",
  text: "Fresh bowls and oats, cooked in Bangalore and at your door by 7:30. From ₹3,500 a month.",
  image: "/images/stock/hero-breakfast.jpg",
  imageAlt: "A breakfast table with a bowl of oats and fruit, vegetable upma and fresh papaya (illustration)",
  buttonLabel: "Choose your plan",
  buttonLink: "/subscribe",
};

export function Hero(props: Partial<typeof heroDefaults>) {
  const p = { ...heroDefaults, ...props };

  return (
    <section aria-label="Welcome to Humming Drops">
      <PhotoHero
        title={p.title}
        text={p.text}
        image={p.image}
        alt={p.imageAlt}
      >
        {p.buttonLabel && (
          <Link href={safeHref(p.buttonLink)} className="btn-lime w-full sm:w-auto">
            {p.buttonLabel}
          </Link>
        )}
      </PhotoHero>
    </section>
  );
}
