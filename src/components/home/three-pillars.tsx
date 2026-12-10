import Link from "next/link";
import { Drop } from "@/components/ui/drop";

const PILLARS = [
  { id: "nutrition", title: "Eat well", copy: "A freshly cooked breakfast, ready when you wake up.", href: "#menu", link: "See the menu" },
  { id: "mind", title: "Feel calmer", copy: "Mindfulness, meditation and a caring community with MedCity Smiles.", href: "#medcity-smiles", link: "About MedCity Smiles" },
  { id: "health", title: "Know your numbers", copy: "Blood sugar, cholesterol and blood pressure checked free each month.", href: "/medcity-smiles#vitals", link: "How the checkup works" },
] as const;

export function ThreePillars() {
  return (
    <section id="three-pillars" aria-labelledby="three-pillars-heading" className="border-y border-rule bg-paper-deep py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 id="three-pillars-heading" className="max-w-xl font-display text-[clamp(1.9rem,3.6vw,2.75rem)] leading-tight text-ink">
          One subscription, three kinds of care
        </h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-3 md:gap-12">
          {PILLARS.map((p) => (
            <li key={p.id} className="border-t border-emerald-800/25 pt-5">
              <Drop className="h-4 w-3 text-papaya" />
              <h3 className="mt-3 font-display text-2xl text-emerald-800">{p.title}</h3>
              <p className="mt-2 max-w-xs leading-relaxed text-body">{p.copy}</p>
              <Link href={p.href} className="text-link mt-2">
                {p.link}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
