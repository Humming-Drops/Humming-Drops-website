import { eq } from "drizzle-orm";
import { db, isDatabaseConfigured } from "@/lib/db";
import { administrativeAuditLogs, siteSettings } from "@/lib/db/schema";
import { DEFAULT_SITE_TEXT, parseSiteText, type SiteText } from "@/lib/site-text";
import { MENU_CATEGORIES } from "@/types/menu";
import { DEFAULT_FAQS } from "@/lib/default-faqs";

export const defaultSiteText = (): SiteText => ({
  ...DEFAULT_SITE_TEXT,
  menu: [
    ...MENU_CATEGORIES.map((c) => ({ title: c.title, summary: c.summary })),
    DEFAULT_SITE_TEXT.menu[2],
  ],
  faqs: DEFAULT_FAQS,
});

/** Saved text, or the defaults. A database problem must never take the home page down. */
export async function getSiteText(): Promise<SiteText> {
  if (!isDatabaseConfigured()) return defaultSiteText();
  try {
    const [row] = await db.select().from(siteSettings).where(eq(siteSettings.key, "home")).limit(1);
    const parsed = row ? parseSiteText(row.value) : null;
    return parsed && "value" in parsed ? parsed.value : defaultSiteText();
  } catch (error) {
    console.error("[SITE TEXT READ ERROR]:", error);
    return defaultSiteText();
  }
}

export async function saveSiteText(value: SiteText, actorUserId: string) {
  await db
    .insert(siteSettings)
    .values({ key: "home", value, updatedByUserId: actorUserId })
    .onConflictDoUpdate({ target: siteSettings.key, set: { value, updatedByUserId: actorUserId, updatedAt: new Date() } });
  await db.insert(administrativeAuditLogs).values({
    actorUserId,
    action: "content.site_text_updated",
    resourceType: "site_settings",
    resourceId: "home",
    metadata: { value },
  });
}
