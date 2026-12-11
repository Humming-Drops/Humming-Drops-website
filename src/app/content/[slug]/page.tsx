import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import { getPublishedPageBySlug, getRedirectTarget } from "@/lib/content-storage";
import { ContentRenderer } from "@/components/content/content-renderer";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const row = await getPublishedPageBySlug(slug);
  if (!row) return { title: "Page not found" };
  const data = row.page.data as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const title = str(data.seoTitle) || row.page.title;
  const description = str(data.seoDescription) || undefined;
  const image = /^(\/(?!\/)|https:\/\/)/.test(str(data.seoImage)) ? str(data.seoImage) : undefined;
  return { title, description, openGraph: { title, description, ...(image ? { images: [image] } : {}) } };
}

export default async function PublicContentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const row = await getPublishedPageBySlug(slug);

  if (!row) {
    // A renamed page: send visitors from the old address to the new one.
    const target = await getRedirectTarget(slug);
    if (target && target !== slug) permanentRedirect(`/content/${target}`);
    notFound();
  }

  const content = <ContentRenderer templateSlug={row.template.slug} data={row.page.data as Record<string, unknown>} />;
  // Drag and drop pages control their own width.
  if (row.template.slug === "visual-page") return <div className="w-full overflow-x-clip py-8 lg:py-12">{content}</div>;

  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
      {content}
    </div>
  );
}
