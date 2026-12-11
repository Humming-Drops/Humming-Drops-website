import { redirect } from "next/navigation";

/** Older links (for example from the audit log) open the editor. */
export default async function ContentPageRedirect({ params }: { params: Promise<{ id: string }> }) {
  redirect(`/admin/design/content/${(await params).id}`);
}
