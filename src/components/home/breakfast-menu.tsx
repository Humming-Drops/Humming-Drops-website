import Image from "next/image";
import { MENU_CATEGORIES } from "@/types/menu";

export function BreakfastMenu() {
  return (
    <section id="menu" aria-labelledby="menu-heading" className="bg-paper py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 id="menu-heading" className="max-w-2xl font-display text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.05] text-ink">
          Bowls and oats, cooked in olive oil
        </h2>

        <div className="mt-12 grid gap-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-end md:gap-8">
          {MENU_CATEGORIES.map((category, i) => (
            <figure key={category.id}>
              <div className={`relative overflow-hidden rounded-2xl bg-paper-deep ${i === 0 ? "aspect-[4/3]" : "aspect-[4/5] max-h-[520px] w-full"}`}>
                <Image src={category.image.src} alt={category.image.alt} fill sizes="(max-width: 768px) 100vw, 58vw" className="object-cover" />
              </div>
              <figcaption className="mt-4 font-display text-2xl text-emerald-800">{category.title}</figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-8 text-sm text-content-muted">
          Natural ingredients, mild spices. The dish list is being finalised; photos are representative.
        </p>
      </div>
    </section>
  );
}
