import Image from "next/image";
import Link from "next/link";
import { MENU_CATEGORIES } from "@/types/menu";

export function BreakfastMenu() {
  return (
    <section id="menu" aria-labelledby="menu-heading" className="border-t border-rule bg-paper py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 id="menu-heading" className="max-w-xl font-display text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.05] text-ink">
            What lands on your table
          </h2>
          <p className="max-w-sm leading-relaxed text-body">
            Cooked in olive oil with natural ingredients and mild spices.
          </p>
        </div>

        <ul className="mt-14 grid gap-8 md:grid-cols-2">
          {MENU_CATEGORIES.map((category) => (
            <li key={category.id} className="settle">
              <div className="relative aspect-[5/4] overflow-hidden rounded-xl bg-paper-deep">
                <Image src={category.image.src} alt={category.image.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink">{category.title}</h3>
              <p className="mt-1 max-w-md leading-relaxed text-body">{category.summary}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-2 border-t border-rule pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-content-muted">Our dish list is being finalised. Photos are representative.</p>
          <Link href="/plans" className="text-link">
            Compare plans
          </Link>
        </div>
      </div>
    </section>
  );
}
