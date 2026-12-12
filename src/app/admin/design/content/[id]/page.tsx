import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isUuid } from "@/lib/api-response";
import { hasPermission } from "@/lib/auth/server";
import { getContentPageById } from "@/lib/content-storage";
import { layoutError, type Layout } from "@/lib/layout";
import { kindOf, toLayout } from "@/lib/page-kinds";
import { AdminNotice } from "@/components/admin/admin-ui";
import { ContentPageEditor } from "./content-page-editor";

export const metadata: Metadata = { title: "Admin Page Editor" };
export const dynamic = "force-dynamic";

export default async function DesignContentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const row = isUuid(id) ? await getContentPageById(id) : null;
  if (!row) notFound();
  if (!(await hasPermission("content:write"))) return <AdminNotice>You don&apos;t have access to the page editor.</AdminNotice>;

  const canPublish = await hasPermission("content:publish");
  const live = row.page.status === "published";
  if (live && !canPublish) return <AdminNotice>This page is live. Publishing rights are needed to change it.</AdminNotice>;

  const data = row.page.data as Record<string, unknown>;
  const stored = data.layout as Layout | undefined;
  const str = (v: unknown) => (typeof v === "string" ? v : "");

  return (
    <ContentPageEditor
      id={id}
      templateSlug={row.template.slug}
      live={live}
      canPublish={canPublish}
      reviewRequestedAt={row.page.reviewRequestedAt?.toISOString() ?? null}
      publishAt={row.page.publishAt?.toISOString() ?? null}
      unpublishAt={row.page.unpublishAt?.toISOString() ?? null}
      details={{
        title: row.page.title,
        slug: row.page.slug,
        seoTitle: str(data.seoTitle).slice(0, 70),
        seoDescription: str(data.seoDescription).slice(0, 160),
        seoImage: str(data.seoImage),
        kind: kindOf(row.template.slug, data),
        summary: str(data.summary).slice(0, 200),
        date: str(data.date),
        time: str(data.time),
        place: str(data.place),
      }}
      initial={stored && !layoutError(stored) ? stored : toLayout(row.template.slug, data)}
    />
  );
}
