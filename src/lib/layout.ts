import { isColourValue } from "@/lib/block-style";

/** Page layouts made in the visual editor. This file is safe to import on the server and the client. */
export interface LayoutBlock {
  type: string;
  props: Record<string, unknown> & { id: string };
}
export interface Layout {
  root: { props: Record<string, unknown> };
  content: LayoutBlock[];
}

export const SITE_PAGES = {
  home: { label: "Home", path: "/" },
  plans: { label: "Plans", path: "/plans" },
  "medcity-smiles": { label: "MedCity Smiles", path: "/medcity-smiles" },
  about: { label: "About", path: "/about" },
  contact: { label: "Contact", path: "/contact" },
} as const;
export type SitePageId = keyof typeof SITE_PAGES;
export const isSitePageId = (value: string): value is SitePageId => Object.hasOwn(SITE_PAGES, value);

export const LAYOUT_BLOCK_TYPES = [
  "Hero",
  "PageHero",
  "WellbeingHero",
  "Menu",
  "Cooking",
  "Journey",
  "Audiences",
  "MedCityTeaser",
  "Vitals",
  "Pricing",
  "PlanComparison",
  "NextSteps",
  "Faq",
  "Beliefs",
  "ImageText",
  "CardRow",
  "NumberedList",
  "BigList",
  "Band",
  "CallToAction",
  "Contact",
  "SplitPanel",
  "Sessions",
  "Heading",
  "Text",
  "Picture",
  "Button",
  "Quote",
  "Spacer",
  "ButtonRow",
  "ContactButtons",
  "Divider",
  "TextColumns",
  "Gallery",
  "Video",
  "Checklist",
  "Callout",
  "Numbers",
  "Table",
] as const;
export type LayoutBlockType = (typeof LAYOUT_BLOCK_TYPES)[number];

const MAX_BLOCKS = 60;
const MAX_BYTES = 200_000;

/** Returns an error message, or null when the layout can be stored. Links and pictures are also checked at render. */
export function layoutError(value: unknown): string | null {
  const layout = value as Partial<Layout> | null;
  if (!layout || typeof layout !== "object" || !Array.isArray(layout.content)) return "The page layout is not valid.";
  if (layout.content.length === 0) return "Add at least one block.";
  if (layout.content.length > MAX_BLOCKS) return `Use up to ${MAX_BLOCKS} blocks.`;
  const known = new Set<string>(LAYOUT_BLOCK_TYPES);
  for (const block of layout.content) {
    if (!block || !known.has(block.type) || typeof block.props !== "object" || typeof block.props?.id !== "string") {
      return "The page contains a block that is not recognised.";
    }
  }
  for (const block of layout.content) {
    if (!isColourValue(block.props.bg) || !isColourValue(block.props.textColor) || !isColourValue(block.props.borderColor)) return "A colour in the page is not valid.";
  }
  return JSON.stringify(layout).length > MAX_BYTES ? "The page is too large to save." : null;
}
