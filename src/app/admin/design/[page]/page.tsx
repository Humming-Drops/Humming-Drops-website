import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasPermission } from "@/lib/auth/server";
import { isSitePageId } from "@/lib/layout";
import { getEditorLayout } from "@/lib/layout-storage";
import { AdminNotice } from "@/components/admin/admin-ui";
import { SitePageEditor } from "./site-page-editor";

export const metadata: Metadata = { title: "Admin Page Editor" };

export default async function EditSitePage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  if (!isSitePageId(page)) notFound();
  if (!(await hasPermission("content:write"))) return <AdminNotice>You don&apos;t have access to the page editor.</AdminNotice>;
  const { layout } = await getEditorLayout(page);
  return <SitePageEditor page={page} initial={layout} canPublish={await hasPermission("content:publish")} />;
}
