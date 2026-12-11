import type { Metadata } from "next";
import Link from "next/link";
import { listLivePages } from "@/lib/content-storage";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Journal",
  description: "News, menus, offers and wellbeing notes from Humming Drops and MedCity Smiles.",
};

const summaryOf = (data: Record<string, unknown>) => {
  const value = [data.summary, data.intro, data.body].find((v) => typeof v === "string" && v.trim()) as string | undefined;
  return value ? (value.length > 140 ? `${value.slice(0, 140).trim()}…` : value) : "";
};

export default async function JournalPage() {
  const rows = await listLivePages();

  return (
    <div className="mx-auto w-full max-w-[80rem] px-5 py-14 sm:px-8 lg:py-20">
      <h1 className="font-display text-[clamp(3.25rem,7vw,6rem)] leading-[0.92] text-ink">Journal</h1>
      {rows.length === 0 ? (
        <p className="mt-8 text-lg text-body">Nothing here yet. Check back soon.</p>
      ) : (
        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {rows.map(({ page, templateName }) => (
            <li key={page.id}>
              <Link href={`/content/${page.slug}`} className="block h-full rounded-3xl bg-white p-8 hover:bg-sage focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800">
                <p className="text-sm text-content-muted">{templateName}</p>
                <h2 className="mt-2 font-display text-2xl text-ink">{page.title}</h2>
                <p className="mt-3 leading-relaxed text-body">{summaryOf(page.data as Record<string, unknown>)}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
