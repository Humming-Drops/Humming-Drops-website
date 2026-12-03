import React from "react";
import Image from "next/image";
import { Droplet, Leaf, Flame, Info } from "lucide-react";
import { MENU_CATEGORIES, COOKING_PRINCIPLES, type MenuItem } from "@/types/menu";

const PRINCIPLE_ICONS: Record<(typeof COOKING_PRINCIPLES)[number]["id"], React.ElementType> = {
  "olive-oil": Droplet,
  natural: Leaf,
  "mild-spices": Flame,
};

function MenuItemRow({ item }: { item: MenuItem }) {
  return (
    <li className="py-4 first:pt-0 last:pb-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h4 className="font-bold text-[15px] text-[#132A1C]">{item.name}</h4>
        <span className="text-xs font-semibold text-[#4F6458]">
          {item.nutrition ? (
            <>
              <span className="font-sans tabular-nums text-[#132A1C]">{item.nutrition.calories} kcal</span>
              {item.nutrition.proteinG !== undefined && <> · {item.nutrition.proteinG} g protein</>}
              {item.nutrition.fibreG !== undefined && <> · {item.nutrition.fibreG} g fibre</>}
            </>
          ) : (
            "Calories: being verified"
          )}
        </span>
      </div>
      <p className="mt-1 text-sm text-[#405347]">{item.description}</p>
      {item.ingredients.length > 0 ? (
        <p className="mt-1.5 text-sm text-[#405347]">
          <span className="font-semibold text-[#132A1C]">Ingredients: </span>
          {item.ingredients.join(", ")}
        </p>
      ) : (
        <p className="mt-1.5 text-sm italic text-[#4F6458]">Ingredient list will be published with the final menu.</p>
      )}
    </li>
  );
}

export function BreakfastMenu() {
  const hasPlaceholders = MENU_CATEGORIES.some((c) => c.items.some((i) => i.isPlaceholder));

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="py-16 sm:py-20 lg:py-24 bg-[#FCFDF9] border-b border-[#E3EFE5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10 sm:mb-12">
          <h2
            id="menu-heading"
            className="font-display text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold text-[#132A1C] tracking-tight leading-[1.15]"
          >
            Our breakfast menu
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#405347] leading-relaxed">
            A rotating menu of breakfast bowls and oats meals, freshly prepared every morning at Berrybeats Cafe and
            planned to help you eat well, consistently.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {MENU_CATEGORIES.map((category) => (
            <article
              key={category.id}
              aria-labelledby={`${category.id}-heading`}
              className="rounded-3xl bg-white border border-[#E3EFE5] overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[16/9] bg-mint">
                <Image
                  src={category.image.src}
                  alt={category.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6 sm:p-7 flex-1 flex flex-col">
                <h3 id={`${category.id}-heading`} className="font-display text-2xl font-extrabold text-[#132A1C]">
                  {category.title}
                </h3>
                <p className="mt-2 text-[15px] text-[#405347] leading-relaxed">{category.summary}</p>
                <ul className="mt-5 pt-5 border-t border-[#E3EFE5] divide-y divide-[#EEF4EF]">
                  {category.items.map((item) => (
                    <MenuItemRow key={item.id} item={item} />
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* How we cook */}
        <div className="mt-8 lg:mt-10 rounded-3xl bg-[#144518] text-white overflow-hidden grid grid-cols-1 md:grid-cols-12">
          <div className="relative md:col-span-4 aspect-[16/10] md:aspect-auto min-h-[200px]">
            <Image
              src="/images/stock/olive-oil.jpg"
              alt="A glass bottle of olive oil beside fresh olives"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
          <div className="md:col-span-8 p-6 sm:p-8 lg:p-10">
            <h3 className="font-display text-xl sm:text-2xl font-extrabold">How we cook</h3>
            <ul className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-5">
              {COOKING_PRINCIPLES.map((p) => {
                const Icon = PRINCIPLE_ICONS[p.id];
                return (
                  <li key={p.id}>
                    <span aria-hidden="true" className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-amber-300" />
                    </span>
                    <p className="mt-3 font-bold">{p.title}</p>
                    <p className="mt-1 text-sm text-emerald-50/90 leading-relaxed">{p.copy}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <p className="mt-6 flex items-start gap-2 text-sm text-[#4F6458] max-w-3xl">
          <Info className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
          <span>
            {hasPlaceholders
              ? "Our full revised menu, with ingredients for every dish, is being finalised. "
              : ""}
            Calorie and nutrition values are approximate and shown only once verified. Photos are representative. Have an allergy
            or dietary need? Tell us when you register.
          </span>
        </p>
      </div>
    </section>
  );
}
