import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Render } from "@puckeditor/core/rsc";
import { builderConfig } from "@/components/builder/config";
import { PreviewBanner } from "@/components/builder/preview-banner";
import { hasPermission } from "@/lib/auth/server";
import { isSitePageId } from "@/lib/layout";
import { getEditorLayout } from "@/lib/layout-storage";

export const metadata: Metadata = { title: "Preview", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

/** Staff-only view of a main page with its saved draft, drawn the way visitors will see it. */
export default async function PreviewSitePage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  if (!isSitePageId(page)) notFound();
  if (!(await hasPermission("content:write"))) redirect("/admin/login");
  const { layout, hasDraft } = await getEditorLayout(page);
  return (
    <>
      <PreviewBanner what={hasDraft ? "your saved draft" : "the live page (no draft saved)"} editHref={`/admin/design/${page}`} />
      <div className="w-full flex-1 overflow-x-clip" data-theme={page === "medcity-smiles" ? "medcity" : undefined}>
        <Render config={builderConfig} data={layout} />
      </div>
    </>
  );
}
