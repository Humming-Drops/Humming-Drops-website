import { Pic } from "@/components/builder/media";

export const cookingDefaults = {
  heading: "How we cook",
  items: [
    { title: "Cooked in olive oil", copy: "Olive oil is our everyday cooking oil." },
    { title: "Natural ingredients", copy: "Real, recognisable ingredients, prepared fresh each morning." },
    { title: "Mild spices", copy: "Gently seasoned for flavour, never overpowering." },
    { title: "Made to order", copy: "We plan and buy for active subscribers, and cook that same morning at Berrybeats Cafe." },
  ],
  image: "/images/stock/olive-oil.jpg",
  imageAlt: "A glass bottle of olive oil beside fresh olives",
};

export function Cooking(props: Partial<typeof cookingDefaults>) {
  const p = { ...cookingDefaults, ...props };
  return (
    <section id="how-we-cook" aria-labelledby="cooking-heading" className="bg-white">
      <div className="mx-auto grid max-w-[90rem] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <div className="settle relative aspect-[5/4] w-full overflow-hidden rounded-3xl">
          <Pic src={p.image} alt={p.imageAlt} sizes="(max-width: 1024px) 100vw, 50vw" />
        </div>
        <div>
          <h2 id="cooking-heading" className="font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.98] text-ink">
            {p.heading}
          </h2>
          <dl className="mt-10 grid gap-x-8 sm:grid-cols-2">
            {p.items.map((item, i) => (
              <div key={i} className="border-t border-ink/20 py-6">
                <dt className="font-display text-xl text-ink">{item.title}</dt>
                <dd className="mt-2 leading-relaxed text-body">{item.copy}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
