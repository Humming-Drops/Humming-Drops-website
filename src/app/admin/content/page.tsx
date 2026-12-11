import type { Metadata } from "next";
import Link from "next/link";
import { hasPermission } from "@/lib/auth/server";
import { listContentPages } from "@/lib/content-storage";
import { SITE_PAGES, type SitePageId } from "@/lib/layout";
import { getEditorLayout } from "@/lib/layout-storage";
import { kindOf, PAGE_KINDS } from "@/lib/page-kinds";
import { PageActions } from "@/components/content/page-actions";
import { StatusBadge } from "@/components/admin/status-badge";
import { AdminNotice, AdminPageHeader, AdminSectionHeading, adminButton, adminCard, adminInput, adminLabel } from "@/components/admin/admin-ui";
import { NewPageForm } from "./new-page-form";

export const metadata: Metadata = { title: "Admin Website" };
export const dynamic = "force-dynamic";

export default async function WebsitePage({ searchParams }: { searchParams: Promise<{ q?: string; status?: string }> }) {
  if (!(await hasPermission("content:write"))) return <AdminNotice>You don&apos;t have access to the website editor.</AdminNotice>;
  const { q = "", status = "" } = await searchParams;
  const canPublish = await hasPermission("content:publish");

  const sitePages = await Promise.all(
    (Object.keys(SITE_PAGES) as SitePageId[]).map(async (id) => ({ id, ...SITE_PAGES[id], ...(await getEditorLayout(id)) }))
  );
  const all = await listContentPages();
  const needle = q.trim().toLowerCase();
  const rows = all.filter(
    ({ page }) => (!status || page.status === status) && (!needle || `${page.title} ${page.slug}`.toLowerCase().includes(needle))
  );
  const now = new Date();

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="Website"
        description={<p>Drag, drop and edit your website. Nothing changes for visitors until you publish.</p>}
        actions={
          <div className="flex flex-wrap gap-2">
            <Link href="/admin/media" className={adminButton("secondary")}>
              Pictures
            </Link>
            {canPublish && (
              <Link href="/admin/design/theme" className={adminButton("secondary")}>
                Theme: colours, logo, menu
              </Link>
            )}
          </div>
        }
      />

      <section className="space-y-3">
        <AdminSectionHeading>Main pages</AdminSectionHeading>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {sitePages.map((page) => (
            <li key={page.id} className={`${adminCard} flex items-center justify-between gap-3 p-4`}>
              <div>
                <h3 className="!text-base font-semibold text-content-primary">{page.label}</h3>
                <p className="text-xs text-content-secondary">
                  {page.hasDraft ? "Unpublished draft" : page.customised ? "Customised" : "Original design"}
                </p>
              </div>
              <div className="flex gap-2">
                <Link href={`/admin/design/${page.id}`} className={adminButton("primary", "sm")} aria-label={`Edit ${page.label} page`}>
                  Edit
                </Link>
                <a href={page.path} target="_blank" rel="noopener noreferrer" className={adminButton("secondary", "sm")} aria-label={`View ${page.label} page`}>
                  View
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <AdminSectionHeading>Your pages</AdminSectionHeading>
        <div className={`${adminCard} p-4`}>
          <NewPageForm />
        </div>

        {all.length > 0 && (
          <form method="get" className="flex flex-wrap items-end gap-3">
            <label className={`${adminLabel} block`}>
              Search name or address
              <input name="q" defaultValue={q} className={`${adminInput} mt-1.5`} />
            </label>
            <label className={`${adminLabel} block`}>
              Status
              <select name="status" defaultValue={status} className={`${adminInput} mt-1.5`}>
                <option value="">All</option>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </label>
            <button type="submit" className={adminButton("secondary")}>
              Apply
            </button>
          </form>
        )}

        {rows.length === 0 ? (
          <p className="text-sm text-content-secondary">{all.length === 0 ? "No pages yet. Create your first one above." : "No pages match."}</p>
        ) : (
          <ul className={`${adminCard} divide-y divide-line-subtle`}>
            {rows.map(({ page, templateSlug }) => (
              <li key={page.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <p className="font-semibold text-content-primary">{page.title}</p>
                  <p className="flex flex-wrap items-center gap-2 text-xs text-content-secondary">
                    {PAGE_KINDS[kindOf(templateSlug, page.data as Record<string, unknown>)].label}
                    <span className="font-mono">/content/{page.slug}</span>
                    <StatusBadge status={page.status} />
                    {page.reviewRequestedAt && page.status !== "published" && <span className="font-semibold text-amber-700">Review requested</span>}
                    {page.status === "published" && page.publishAt && page.publishAt > now && <span>Scheduled</span>}
                    {page.status === "published" && page.unpublishAt && page.unpublishAt <= now && <span>Ended</span>}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link href={`/admin/design/content/${page.id}`} className={adminButton("primary", "sm")} aria-label={`Edit ${page.title}`}>
                    Edit
                  </Link>
                  <PageActions id={page.id} title={page.title} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
