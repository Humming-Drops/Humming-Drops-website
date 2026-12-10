import Image from "next/image";
import { MENU_CATEGORIES, COOKING_PRINCIPLES } from "@/types/menu";
import { Drop } from "@/components/ui/drop";

export function BreakfastMenu() {
  return (
    <section id="menu" aria-labelledby="menu-heading" className="bg-paper py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-xl">
          <h2 id="menu-heading" className="font-display text-[clamp(1.9rem,3.6vw,2.75rem)] leading-tight text-ink">
            What we cook
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-body">
            A rotating menu of bowls and oats, made each morning at Berrybeats Cafe.
          </p>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {MENU_CATEGORIES.map((category) => {
            const dishes = category.items.filter((item) => !item.isPlaceholder);
            return (
              <article key={category.id} aria-labelledby={`${category.id}-heading`}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-paper-deep">
                  <Image src={category.image.src} alt={category.image.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                </div>
                <h3 id={`${category.id}-heading`} className="mt-5 font-display text-2xl text-ink">
                  {category.title}
                </h3>
                <p className="mt-1.5 max-w-md leading-relaxed text-body">{category.summary}</p>
                {dishes.length > 0 && (
                  <ul className="mt-4 divide-y divide-rule border-t border-rule">
                    {dishes.map((item) => (
                      <li key={item.id} className="flex items-baseline justify-between gap-4 py-3">
                        <span className="font-semibold text-ink">{item.name}</span>
                        {item.nutrition && <span className="text-sm tabular-nums text-content-muted">{item.nutrition.calories} kcal</span>}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            );
          })}
        </div>

        <ul className="mt-12 flex flex-col gap-3 border-t border-rule pt-6 sm:flex-row sm:gap-10">
          {COOKING_PRINCIPLES.map((p) => (
            <li key={p.id} className="flex items-center gap-2.5 font-semibold text-emerald-800">
              <Drop className="h-3.5 w-2.5 text-papaya" />
              {p.title}
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-2xl text-sm text-content-muted">
          Dish names and ingredients are being finalised. Photos are representative. Tell us about any allergy when you register.
        </p>
      </div>
    </section>
  );
}
