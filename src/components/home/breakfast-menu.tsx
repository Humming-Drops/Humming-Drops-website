import Image from "next/image";
import { MENU_CATEGORIES } from "@/types/menu";
import { getSiteText } from "@/lib/site-text-storage";

const COOKING = {
  id: "olive-oil",
  image: { src: "/images/stock/olive-oil.jpg", alt: "A glass bottle of olive oil beside fresh olives" },
};

export async function BreakfastMenu() {
  const { menuHeading, menu } = await getSiteText();
  // Pictures stay with the design; staff edit the words.
  const cards = [...MENU_CATEGORIES, COOKING].map((item, i) => ({ id: item.id, image: item.image, ...menu[i] }));

  return (
    <section id="menu" aria-labelledby="menu-heading" className="py-24 lg:py-36">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <h2 id="menu-heading" className="mx-auto max-w-3xl text-center font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.98] text-ink">
          {menuHeading}
        </h2>

        <ul className="mt-16 grid gap-x-5 gap-y-12 md:grid-cols-3">
          {cards.map((item) => (
            <li key={item.id} className="settle">
              <div className="relative aspect-square overflow-hidden rounded-3xl bg-paper-deep">
                <Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
              </div>
              <h3 className="mt-6 font-display text-2xl text-ink">{item.title}</h3>
              <p className="mt-2 max-w-sm leading-relaxed text-body">{item.summary}</p>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-center text-sm text-content-muted">Our dish list is being finalised. Photos are representative.</p>
      </div>
    </section>
  );
}
