import { and, desc, eq, inArray } from "drizzle-orm";
import { db, isDatabaseConfigured } from "@/lib/db";
import { administrativeAuditLogs, siteSettings, users } from "@/lib/db/schema";
import { defaultLayout } from "@/lib/default-layouts";
import { layoutError, type Layout, type SitePageId } from "@/lib/layout";
import { getSiteText } from "@/lib/site-text-storage";

interface Stored {
  draft?: Layout | null;
  published?: Layout | null;
}

const key = (page: SitePageId) => `layout:${page}`;

async function read(page: SitePageId): Promise<Stored> {
  if (!isDatabaseConfigured()) return {};
  const [row] = await db.select().from(siteSettings).where(eq(siteSettings.key, key(page))).limit(1);
  return (row?.value as Stored) ?? {};
}

const usable = (value: Layout | null | undefined) => (value && !layoutError(value) ? value : null);

/** What visitors see. A database problem must never take a page down. */
export async function getPublishedLayout(page: SitePageId): Promise<Layout> {
  try {
    const published = usable((await read(page)).published);
    if (published) return published;
  } catch (error) {
    console.error("[LAYOUT READ ERROR]:", error);
  }
  return defaultLayout(page, await getSiteText());
}

/** What the editor opens with. */
export async function getEditorLayout(page: SitePageId) {
  const stored = await read(page);
  const published = usable(stored.published);
  return {
    layout: usable(stored.draft) ?? published ?? defaultLayout(page, await getSiteText()),
    hasDraft: Boolean(stored.draft),
    customised: Boolean(published),
  };
}

async function audit(actorUserId: string, action: string, page: SitePageId, metadata: unknown) {
  await db.insert(administrativeAuditLogs).values({ actorUserId, action, resourceType: "page_layout", resourceId: page, metadata });
}

export async function saveLayout(page: SitePageId, layout: Layout, publish: boolean, actorUserId: string) {
  const stored = await read(page);
  const value: Stored = publish ? { published: layout, draft: null } : { ...stored, draft: layout };
  await db
    .insert(siteSettings)
    .values({ key: key(page), value, updatedByUserId: actorUserId })
    .onConflictDoUpdate({ target: siteSettings.key, set: { value, updatedByUserId: actorUserId, updatedAt: new Date() } });
  await audit(actorUserId, publish ? "content.layout_published" : "content.layout_draft_saved", page, { layout });
}

/** Saved and published versions of a page, newest first. */
export async function listLayoutHistory(page: SitePageId) {
  const rows = await db
    .select({
      id: administrativeAuditLogs.id,
      action: administrativeAuditLogs.action,
      metadata: administrativeAuditLogs.metadata,
      at: administrativeAuditLogs.createdAt,
      who: users.email,
    })
    .from(administrativeAuditLogs)
    .leftJoin(users, eq(users.id, administrativeAuditLogs.actorUserId))
    .where(
      and(
        eq(administrativeAuditLogs.resourceType, "page_layout"),
        eq(administrativeAuditLogs.resourceId, page),
        inArray(administrativeAuditLogs.action, ["content.layout_published", "content.layout_draft_saved"])
      )
    )
    .orderBy(desc(administrativeAuditLogs.createdAt))
    .limit(30);
  return rows.map((row) => ({
    id: row.id,
    label: row.action === "content.layout_published" ? "published" : "draft saved",
    who: row.who,
    at: row.at.toISOString(),
    layout: usable((row.metadata as { layout?: Layout } | null)?.layout),
  }));
}

/** Back to the original design. The removed layout is kept in the audit log. */
export async function resetLayout(page: SitePageId, actorUserId: string) {
  const stored = await read(page);
  await db.delete(siteSettings).where(eq(siteSettings.key, key(page)));
  await audit(actorUserId, "content.layout_reset", page, { removed: stored });
}
