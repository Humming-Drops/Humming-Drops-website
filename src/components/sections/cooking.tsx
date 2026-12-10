import Image from "next/image";

const PRINCIPLES = [
  { title: "Cooked in olive oil", copy: "Olive oil is our everyday cooking oil." },
  { title: "Natural ingredients", copy: "Real, recognisable ingredients, prepared fresh each morning." },
  { title: "Mild spices", copy: "Gently seasoned for flavour, never overpowering." },
  { title: "Made to order", copy: "We plan and buy for active subscribers, and cook that same morning at Berrybeats Cafe." },
];

export function Cooking() {
  return (
    <section id="how-we-cook" aria-labelledby="cooking-heading" className="bg-white">
      <div className="mx-auto grid max-w-[90rem] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <div className="settle relative aspect-[5/4] w-full overflow-hidden rounded-3xl">
          <Image src="/images/stock/olive-oil.jpg" alt="A glass bottle of olive oil beside fresh olives" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>
        <div>
          <h2 id="cooking-heading" className="font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.98] text-ink">
            How we cook
          </h2>
          <dl className="mt-10 grid gap-x-8 sm:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <div key={p.title} className="border-t border-ink/20 py-6">
                <dt className="font-display text-xl text-ink">{p.title}</dt>
                <dd className="mt-2 leading-relaxed text-body">{p.copy}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
