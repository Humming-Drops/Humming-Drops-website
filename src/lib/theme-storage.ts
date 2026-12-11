import { eq } from "drizzle-orm";
import { db, isDatabaseConfigured } from "@/lib/db";
import { administrativeAuditLogs, siteSettings } from "@/lib/db/schema";
import { DEFAULT_THEME, parseTheme, type Theme } from "@/lib/theme";

/** Saved theme, or the original. A database problem must never take the site down. */
export async function getTheme(): Promise<Theme> {
  if (!isDatabaseConfigured()) return DEFAULT_THEME;
  try {
    const [row] = await db.select().from(siteSettings).where(eq(siteSettings.key, "theme")).limit(1);
    const parsed = row ? parseTheme(row.value) : null;
    return parsed && "value" in parsed ? parsed.value : DEFAULT_THEME;
  } catch (error) {
    console.error("[THEME READ ERROR]:", error);
    return DEFAULT_THEME;
  }
}

/** Pass null to go back to the original theme. */
export async function saveTheme(theme: Theme | null, actorUserId: string) {
  if (theme) {
    await db
      .insert(siteSettings)
      .values({ key: "theme", value: theme, updatedByUserId: actorUserId })
      .onConflictDoUpdate({ target: siteSettings.key, set: { value: theme, updatedByUserId: actorUserId, updatedAt: new Date() } });
  } else {
    await db.delete(siteSettings).where(eq(siteSettings.key, "theme"));
  }
  await db.insert(administrativeAuditLogs).values({
    actorUserId,
    action: theme ? "content.theme_updated" : "content.theme_reset",
    resourceType: "site_settings",
    resourceId: "theme",
    metadata: { theme },
  });
}
