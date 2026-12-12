import type { Metadata } from "next";
import { hasPermission } from "@/lib/auth/server";
import { listMedia } from "@/lib/media-storage";
import { AdminNotice, AdminPageHeader } from "@/components/admin/admin-ui";
import { MediaGrid } from "./media-grid";

export const metadata: Metadata = { title: "Admin Pictures" };
export const dynamic = "force-dynamic";

export default async function MediaPage() {
  if (!(await hasPermission("content:write"))) return <AdminNotice>You don&apos;t have access to the picture library.</AdminNotice>;
  const files = await listMedia();
  return (
    <div className="space-y-6">
      <AdminPageHeader title="Pictures" description={<p>Every picture uploaded in the editor. Click one to copy its link. Removing a picture from this list does not break pages that already use it.</p>} />
      <MediaGrid files={files.map((f) => ({ id: f.id, url: f.url, name: f.fileName, size: f.sizeBytes, at: f.createdAt.toISOString() }))} />
    </div>
  );
}
