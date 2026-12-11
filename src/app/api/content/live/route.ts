import { NextResponse } from "next/server";
import { listLivePages } from "@/lib/content-storage";
import { BANNER_KINDS, kindOf } from "@/lib/page-kinds";

export const dynamic = "force-dynamic";

const text = (v: unknown) => (typeof v === "string" ? v : "");

/** Public: the current banner and upcoming sessions. Only published, in-schedule pages are returned. */
export async function GET(request: Request) {
  const kind = new URL(request.url).searchParams.get("kind");
  try {
    const pages = async () =>
      (await listLivePages(undefined, 100)).map((row) => ({
        ...row,
        type: kindOf(row.templateSlug, row.page.data as Record<string, unknown>),
      }));
    if (kind === "banner") {
      const row = (await pages()).find((p) => BANNER_KINDS.includes(p.type));
      if (!row) return NextResponse.json({ banner: null });
      const data = row.page.data as Record<string, unknown>;
      return NextResponse.json({
        banner: { text: text(data.headline) || text(data.heading) || row.page.title, href: `/content/${row.page.slug}` },
      });
    }
    if (kind === "sessions") {
      const rows = (await pages()).filter((p) => p.type === "event").slice(0, 6);
      return NextResponse.json({
        sessions: rows.map(({ page }) => {
          const data = page.data as Record<string, unknown>;
          return {
            href: `/content/${page.slug}`,
            name: text(data.heading) || page.title,
            date: text(data.date),
            time: text(data.time),
            place: text(data.place),
          };
        }),
      });
    }
    return NextResponse.json({ error: "Unknown kind" }, { status: 400 });
  } catch (error) {
    console.error("[LIVE CONTENT ERROR]:", error);
    return NextResponse.json({ banner: null, sessions: [] });
  }
}
