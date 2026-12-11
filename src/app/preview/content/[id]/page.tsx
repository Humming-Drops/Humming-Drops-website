import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { ContentRenderer } from "@/components/content/content-renderer";
import { PreviewBanner } from "@/components/builder/preview-banner";
import { isUuid } from "@/lib/api-response";
import { hasPermission } from "@/lib/auth/server";
import { getContentPageById } from "@/lib/content-storage";

export const metadata: Metadata = { title: "Preview", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

/** Staff-only view of one of your pages, including drafts and scheduled pages. */
export default async function PreviewContentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!(await hasPermission("content:write"))) redirect("/admin/login");
  const row = isUuid(id) ? await getContentPageById(id) : null;
  if (!row) notFound();
  const status = row.page.status === "published" ? "the published page" : "your saved draft";
  return (
    <>
      <PreviewBanner what={status} editHref={`/admin/design/content/${id}`} />
      <div className="w-full overflow-x-clip py-8 lg:py-12">
        <ContentRenderer templateSlug={row.template.slug} data={row.page.data as Record<string, unknown>} />
      </div>
    </>
  );
}
