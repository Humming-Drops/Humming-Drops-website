import { MENU_CATEGORIES } from "@/types/menu";
import { Pic } from "@/components/builder/media";

export const menuDefaults = {
  heading: "Simple food, made properly",
  cards: [
    ...MENU_CATEGORIES.map((c) => ({ title: c.title, summary: c.summary, image: c.image.src, imageAlt: c.image.alt })),
    {
      title: "Cooked with care",
      summary: "Olive oil, natural ingredients and mild spices in everything we make.",
      image: "/images/stock/olive-oil.jpg",
      imageAlt: "A glass bottle of olive oil beside fresh olives",
    },
  ],
  note: "Our dish list is being finalised. Photos are representative.",
};

export function BreakfastMenu(props: Partial<typeof menuDefaults>) {
  const { heading, cards, note } = { ...menuDefaults, ...props };

  return (
    <section id="menu" aria-labelledby="menu-heading" className="py-24 lg:py-36">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <h2 id="menu-heading" className="mx-auto max-w-3xl text-center font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.98] text-ink">
          {heading}
        </h2>

        <ul className="mt-16 grid gap-x-5 gap-y-12 md:grid-cols-3">
          {cards.map((item, i) => (
            <li key={i} className="settle">
              <div className="relative aspect-square overflow-hidden rounded-3xl bg-paper-deep">
                <Pic src={item.image} alt={item.imageAlt} sizes="(max-width: 768px) 100vw, 33vw" />
              </div>
              <h3 className="mt-6 font-display text-2xl text-ink">{item.title}</h3>
              <p className="mt-2 max-w-sm leading-relaxed text-body">{item.summary}</p>
            </li>
          ))}
        </ul>

        {note && <p className="mt-10 text-center text-sm text-content-muted">{note}</p>}
      </div>
    </section>
  );
}
