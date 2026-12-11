import { and, desc, eq, gt, inArray, isNull, lte, or, sql } from "drizzle-orm";
import { db, isDatabaseConfigured } from "@/lib/db";
import { contentAuditLogs, contentPages, contentTemplates, administrativeAuditLogs, pageRedirects, users } from "@/lib/db/schema";
import {
  isContentTemplateSchema,
  isValidContentSlug,
  validateContentData,
  type ContentTemplateSchema,
  type ContentValidationError,
} from "@/lib/content-validation";
import { EXTRA_CONTENT_TEMPLATES } from "@/lib/content-templates";

const DEFAULT_CONTENT_TEMPLATES = [
  {
    id: "00000000-0000-0000-0000-000000000001",
    slug: "announcement-banner",
    name: "Announcement Banner",
    description: "A short site-wide banner, e.g. a delivery-area update or a scheduled pause notice.",
    isActive: true,
    createdAt: new Date("2026-01-01T00:00:00.000Z"),
    updatedAt: new Date("2026-01-01T00:00:00.000Z"),
    schema: {
      fields: [
        { key: "headline", label: "Headline", type: "text" as const, required: true, maxLength: 120 },
        { key: "body", label: "Body", type: "richtext" as const, required: true, maxLength: 500 },
        { key: "ctaLabel", label: "CTA label", type: "text" as const, required: false, maxLength: 40 },
        { key: "ctaUrl", label: "CTA link", type: "url" as const, required: false },
      ],
    },
  },
  {
    id: "00000000-0000-0000-0000-000000000002",
    slug: "simple-page",
    name: "Simple Page",
    description: "A single-column page with a title, body copy, and an optional image.",
    isActive: true,
    createdAt: new Date("2026-01-01T00:00:00.000Z"),
    updatedAt: new Date("2026-01-01T00:00:00.000Z"),
    schema: {
      fields: [
        { key: "heading", label: "Heading", type: "text" as const, required: true, maxLength: 150 },
        { key: "body", label: "Body", type: "richtext" as const, required: true, maxLength: 5000 },
        { key: "imageUrl", label: "Image URL", type: "image_url" as const, required: false },
      ],
    },
  },
  {
    id: "00000000-0000-0000-0000-000000000009",
    slug: "page-builder",
    name: "Page Builder",
    description: "Build your own page from blocks.",
    isActive: true,
    createdAt: new Date("2026-01-01T00:00:00.000Z"),
    updatedAt: new Date("2026-01-01T00:00:00.000Z"),
    schema: {
      fields: [
        { key: "heading", label: "Page heading", type: "text" as const, required: true, maxLength: 150 },
        { key: "blocks", label: "Blocks", type: "blocks" as const, required: true },
      ],
    },
  },
  {
    id: "00000000-0000-0000-0000-000000000010",
    slug: "visual-page",
    name: "Drag and Drop Page",
    description: "Build a page visually. Create and edit it from Design.",
    isActive: true,
    createdAt: new Date("2026-01-01T00:00:00.000Z"),
    updatedAt: new Date("2026-01-01T00:00:00.000Z"),
    schema: {
      fields: [
        { key: "layout", label: "Page layout", type: "layout" as const, required: true },
        { key: "kind", label: "Page type", type: "text" as const, required: false, maxLength: 40 },
        { key: "summary", label: "Summary", type: "text" as const, required: false, maxLength: 200 },
        { key: "date", label: "Date", type: "text" as const, required: false, maxLength: 60 },
        { key: "time", label: "Time", type: "text" as const, required: false, maxLength: 60 },
        { key: "place", label: "Place", type: "text" as const, required: false, maxLength: 120 },
        { key: "seoTitle", label: "Search title", type: "text" as const, required: false, maxLength: 70 },
        { key: "seoDescription", label: "Search description", type: "text" as const, required: false, maxLength: 160 },
        { key: "seoImage", label: "Share picture", type: "text" as const, required: false, maxLength: 500 },
      ],
    },
  },
  ...EXTRA_CONTENT_TEMPLATES.map((template, i) => ({
    ...template,
    id: `00000000-0000-0000-0000-${String(i + 3).padStart(12, "0")}`,
    isActive: true,
    createdAt: new Date("2026-01-01T00:00:00.000Z"),
    updatedAt: new Date("2026-01-01T00:00:00.000Z"),
  })),
];

export class ContentValidationFailure extends Error {
  errors: ContentValidationError[];
  constructor(errors: ContentValidationError[]) {
    super("Content data failed template validation.");
    this.errors = errors;
  }
}

async function getTemplateSchemaOrThrow(templateId: string): Promise<ContentTemplateSchema> {
  const [template] = await db
    .select()
    .from(contentTemplates)
    .where(eq(contentTemplates.id, templateId))
    .limit(1);

  if (!template || !template.isActive) {
    throw new Error("Content template not found or inactive.");
  }
  if (!isContentTemplateSchema(template.schema)) {
    throw new Error("Content template schema is malformed.");
  }
  return template.schema;
}

export async function listActiveTemplates() {
  if (!isDatabaseConfigured()) {
    return DEFAULT_CONTENT_TEMPLATES;
  }
  return db
    .select()
    .from(contentTemplates)
    .where(eq(contentTemplates.isActive, true))
    .orderBy(contentTemplates.name);
}

export async function listContentPages() {
  if (!isDatabaseConfigured()) {
    return [];
  }
  return db
    .select({
      page: contentPages,
      templateName: contentTemplates.name,
      templateSlug: contentTemplates.slug,
    })
    .from(contentPages)
    .innerJoin(contentTemplates, eq(contentTemplates.id, contentPages.templateId))
    .orderBy(desc(contentPages.updatedAt));
}

export async function getContentPageById(id: string) {
  if (!isDatabaseConfigured()) {
    return null;
  }
  const [row] = await db
    .select({ page: contentPages, template: contentTemplates })
    .from(contentPages)
    .innerJoin(contentTemplates, eq(contentTemplates.id, contentPages.templateId))
    .where(eq(contentPages.id, id))
    .limit(1);
  return row ?? null;
}

export async function getPublishedPageBySlug(slug: string) {
  if (!isDatabaseConfigured()) {
    return null;
  }
  const [row] = await db
    .select({ page: contentPages, template: contentTemplates })
    .from(contentPages)
    .innerJoin(contentTemplates, eq(contentTemplates.id, contentPages.templateId))
    .where(and(eq(contentPages.slug, slug), isLive()))
    .limit(1);

  return row ?? null;
}

/** Published, and inside its schedule window if it has one. Evaluated on every read, so no timer is needed. */
function isLive() {
  return and(
    eq(contentPages.status, "published"),
    or(isNull(contentPages.publishAt), lte(contentPages.publishAt, sql`now()`)),
    or(isNull(contentPages.unpublishAt), gt(contentPages.unpublishAt, sql`now()`))
  );
}

/** Live pages, newest first, optionally limited to some templates. */
export async function listLivePages(templateSlugs?: string[], limit = 50) {
  if (!isDatabaseConfigured()) return [];
  return db
    .select({ page: contentPages, templateSlug: contentTemplates.slug, templateName: contentTemplates.name })
    .from(contentPages)
    .innerJoin(contentTemplates, eq(contentTemplates.id, contentPages.templateId))
    .where(and(isLive(), templateSlugs ? inArray(contentTemplates.slug, templateSlugs) : undefined))
    .orderBy(desc(contentPages.publishedAt))
    .limit(limit);
}

export async function listAuditLogsForPage(pageId: string) {
  if (!isDatabaseConfigured()) {
    return [];
  }
  return db
    .select({
      id: contentAuditLogs.id,
      action: contentAuditLogs.action,
      createdAt: contentAuditLogs.createdAt,
      snapshot: contentAuditLogs.snapshot,
      actorEmail: users.email,
    })
    .from(contentAuditLogs)
    .leftJoin(users, eq(users.id, contentAuditLogs.actorUserId))
    .where(eq(contentAuditLogs.pageId, pageId))
    .orderBy(desc(contentAuditLogs.createdAt));
}

async function recordAudit(pageId: string, actorUserId: string | null, action: string, snapshot: unknown) {
  await db.insert(contentAuditLogs).values({ pageId, actorUserId, action, snapshot });
  await db.insert(administrativeAuditLogs).values({
    actorUserId,
    action: `content.${action}`,
    resourceType: "content_page",
    resourceId: pageId,
    metadata: { snapshot },
  });
}

export async function createContentPage(params: {
  templateId: string;
  slug: string;
  title: string;
  data: Record<string, unknown>;
  actorUserId: string;
}) {
  if (!isValidContentSlug(params.slug)) {
    throw new ContentValidationFailure([
      { field: "slug", message: "Slug must be 3-80 lowercase letters, numbers, or hyphens." },
    ]);
  }
  if (!params.title || params.title.trim().length === 0) {
    throw new ContentValidationFailure([{ field: "title", message: "Title is required." }]);
  }

  const schema = await getTemplateSchemaOrThrow(params.templateId);
  const errors = validateContentData(schema, params.data);
  if (errors.length > 0) {
    throw new ContentValidationFailure(errors);
  }

  const [created] = await db
    .insert(contentPages)
    .values({
      templateId: params.templateId,
      slug: params.slug,
      title: params.title.trim(),
      data: params.data,
      status: "draft",
      createdByUserId: params.actorUserId,
    })
    .returning();

  await recordAudit(created.id, params.actorUserId, "created", { title: created.title, slug: created.slug, data: created.data });
  return created;
}

/** Where an old web address now points, if the page was renamed. */
export async function getRedirectTarget(slug: string): Promise<string | null> {
  if (!isDatabaseConfigured()) return null;
  const [row] = await db.select({ to: pageRedirects.toSlug }).from(pageRedirects).where(eq(pageRedirects.fromSlug, slug)).limit(1);
  return row?.to ?? null;
}

/** An editor without publish rights asks for a publisher to check the page. */
export async function requestPageReview(id: string, actorUserId: string) {
  const [updated] = await db
    .update(contentPages)
    .set({ reviewRequestedAt: new Date(), reviewRequestedByUserId: actorUserId })
    .where(eq(contentPages.id, id))
    .returning();
  if (!updated) throw new Error("Content page not found.");
  await recordAudit(id, actorUserId, "review_requested", { title: updated.title, slug: updated.slug });
  return updated;
}

export async function updateContentPageDraft(params: {
  id: string;
  slug?: string;
  title: string;
  data: Record<string, unknown>;
  actorUserId: string;
}) {
  const existing = await getContentPageById(params.id);
  if (!existing) {
    throw new Error("Content page not found.");
  }
  if (!params.title || params.title.trim().length === 0) {
    throw new ContentValidationFailure([{ field: "title", message: "Title is required." }]);
  }

  // A page made with an old template becomes a drag and drop page the first time its layout is saved.
  let templateId = existing.page.templateId;
  if (params.data.layout) {
    const [visual] = await db.select({ id: contentTemplates.id }).from(contentTemplates).where(eq(contentTemplates.slug, "visual-page")).limit(1);
    if (visual) templateId = visual.id;
  }

  const schema = await getTemplateSchemaOrThrow(templateId);
  const errors = validateContentData(schema, params.data);
  if (errors.length > 0) {
    throw new ContentValidationFailure(errors);
  }

  const newSlug = params.slug?.trim();
  const renamed = Boolean(newSlug) && newSlug !== existing.page.slug;
  if (renamed) {
    if (!isValidContentSlug(newSlug!)) {
      throw new ContentValidationFailure([{ field: "slug", message: "The web address needs 3-80 lowercase letters, numbers or hyphens." }]);
    }
    const [taken] = await db.select({ id: contentPages.id }).from(contentPages).where(eq(contentPages.slug, newSlug!)).limit(1);
    if (taken) throw new ContentValidationFailure([{ field: "slug", message: "That web address is already used by another page." }]);
  }

  const [updated] = await db
    .update(contentPages)
    .set({ templateId, ...(renamed ? { slug: newSlug! } : {}), title: params.title.trim(), data: params.data, updatedAt: new Date() })
    .where(eq(contentPages.id, params.id))
    .returning();
  if (!updated) throw new Error("Content page not found.");

  if (renamed) {
    // Old links keep working: the old address, and any earlier ones, now lead to the new one.
    await db.delete(pageRedirects).where(eq(pageRedirects.fromSlug, newSlug!));
    await db.update(pageRedirects).set({ toSlug: newSlug! }).where(eq(pageRedirects.toSlug, existing.page.slug));
    await db
      .insert(pageRedirects)
      .values({ fromSlug: existing.page.slug, toSlug: newSlug! })
      .onConflictDoUpdate({ target: pageRedirects.fromSlug, set: { toSlug: newSlug! } });
  }

  await recordAudit(updated.id, params.actorUserId, "updated", { title: updated.title, slug: updated.slug, data: updated.data });
  return updated;
}

export async function publishContentPage(id: string, actorUserId: string) {
  const existing = await getContentPageById(id);
  if (!existing) throw new Error("Content page not found.");
  // Publishing twice must not reset the publish date or add audit noise.
  if (existing.page.status === "published") return existing.page;

  const [updated] = await db
    .update(contentPages)
    .set({
      status: "published",
      publishedAt: new Date(),
      publishedByUserId: actorUserId,
      reviewRequestedAt: null,
      reviewRequestedByUserId: null,
      updatedAt: new Date(),
    })
    .where(eq(contentPages.id, id))
    .returning();
  if (!updated) throw new Error("Content page not found.");

  await recordAudit(updated.id, actorUserId, "published", { title: updated.title, slug: updated.slug });
  return updated;
}

export async function unpublishContentPage(id: string, actorUserId: string) {
  const existing = await getContentPageById(id);
  if (!existing) throw new Error("Content page not found.");
  if (existing.page.status !== "published") return existing.page;

  const [updated] = await db
    .update(contentPages)
    .set({ status: "draft", updatedAt: new Date() })
    .where(eq(contentPages.id, id))
    .returning();
  if (!updated) throw new Error("Content page not found.");

  await recordAudit(updated.id, actorUserId, "unpublished", { title: updated.title, slug: updated.slug });
  return updated;
}

export async function scheduleContentPage(
  id: string,
  publishAt: Date | null,
  unpublishAt: Date | null,
  actorUserId: string
) {
  const [updated] = await db
    .update(contentPages)
    .set({ publishAt, unpublishAt, updatedAt: new Date() })
    .where(eq(contentPages.id, id))
    .returning();
  if (!updated) throw new Error("Content page not found.");
  await recordAudit(id, actorUserId, "scheduled", { title: updated.title, publishAt, unpublishAt });
  return updated;
}

/** Copies a page into a new draft with a free "-copy" slug. */
export async function duplicateContentPage(id: string, actorUserId: string) {
  const existing = await getContentPageById(id);
  if (!existing) throw new Error("Content page not found.");
  const base = `${existing.page.slug.slice(0, 70).replace(/-+$/, "")}-copy`;
  const taken = new Set((await db.select({ slug: contentPages.slug }).from(contentPages)).map((r) => r.slug));
  let slug = base;
  for (let n = 2; taken.has(slug); n++) slug = `${base}-${n}`;

  const [created] = await db
    .insert(contentPages)
    .values({
      templateId: existing.page.templateId,
      slug,
      title: `${existing.page.title.slice(0, 143)} (copy)`,
      data: existing.page.data,
      status: "draft",
      createdByUserId: actorUserId,
    })
    .returning();
  await recordAudit(created.id, actorUserId, "created", { title: created.title, slug, data: created.data, copiedFrom: id });
  return created;
}

export async function deleteContentPage(id: string, actorUserId: string) {
  const [deleted] = await db.delete(contentPages).where(eq(contentPages.id, id)).returning();
  if (!deleted) throw new Error("Content page not found.");
  // Old addresses that led to this page lead nowhere now.
  await db.delete(pageRedirects).where(or(eq(pageRedirects.toSlug, deleted.slug), eq(pageRedirects.fromSlug, deleted.slug)));
  // The page's own history goes with it; the admin audit log keeps what was removed.
  await db.insert(administrativeAuditLogs).values({
    actorUserId,
    action: "content.deleted",
    resourceType: "content_page",
    resourceId: id,
    metadata: { snapshot: { title: deleted.title, slug: deleted.slug, data: deleted.data } },
  });
}
