import { Render } from "@puckeditor/core/rsc";
import { builderConfig } from "@/components/builder/config";
import { getPublishedLayout } from "@/lib/layout-storage";
import type { SitePageId } from "@/lib/layout";

/** A public page drawn from its published layout, or its original design. */
export async function SitePage({ page }: { page: SitePageId }) {
  const layout = await getPublishedLayout(page);
  return (
    <div className="w-full flex-1 overflow-x-clip" data-theme={page === "medcity-smiles" ? "medcity" : undefined}>
      <Render config={builderConfig} data={layout} />
    </div>
  );
}
