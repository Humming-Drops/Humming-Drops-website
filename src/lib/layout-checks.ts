import { colourHex, contrastRatio } from "@/lib/block-style";
import type { Layout } from "@/lib/layout";

export interface LayoutWarning {
  blockId: string;
  type: string;
  message: string;
}

const PLACEHOLDER = /\[[A-Za-z][^\]]{0,60}\]/;
const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const LINK_PAIRS: [string, string][] = [["label", "link"], ["buttonLabel", "buttonLink"], ["secondLabel", "secondLink"]];

/** Things worth fixing before publishing: missing picture descriptions, empty links, leftover placeholder text. */
export function layoutWarnings(layout: Layout): LayoutWarning[] {
  const out: LayoutWarning[] = [];
  for (const block of layout.content) {
    const add = (message: string) => {
      if (!out.some((w) => w.blockId === block.props.id && w.message === message)) out.push({ blockId: block.props.id, type: block.type, message });
    };
    const checkObject = (o: Record<string, unknown>) => {
      if ("image" in o && text(o.image) && !text(o.imageAlt)) add("A picture has no description for screen readers.");
      for (const [labelKey, linkKey] of LINK_PAIRS) {
        if (labelKey in o && linkKey in o && text(o[labelKey]) && (!text(o[linkKey]) || text(o[linkKey]) === "#")) add("A button has no link.");
      }
    };
    const walk = (value: unknown, depth = 0) => {
      if (depth > 4) return;
      if (typeof value === "string") {
        if (PLACEHOLDER.test(value)) add("Still has placeholder text in square brackets.");
      } else if (Array.isArray(value)) {
        value.forEach((v) => walk(v, depth + 1));
      } else if (value && typeof value === "object") {
        checkObject(value as Record<string, unknown>);
        for (const [k, v] of Object.entries(value)) if (k !== "id") walk(v, depth + 1);
      }
    };
    walk(block.props);
    // Chosen colours must stay readable together. Unset colours use the site's normal text and page colours.
    if (block.props.bg || block.props.textColor) {
      const ratio = contrastRatio(colourHex(block.props.textColor) ?? "#4a5a52", colourHex(block.props.bg) ?? "#f4f3ea");
      if (ratio < 4.5) add(`The text and background colours are hard to read together (contrast ${ratio.toFixed(1)}:1, aim for 4.5:1).`);
    }
    if (block.type === "Video" && !text(block.props.url)) add("The video has no link yet.");
    if (block.type === "Video" && text(block.props.url) && !text(block.props.title)) add("The video has no title for screen readers.");
    if ((block.type === "Heading" || block.type === "Text") && !text(block.props.text)) add("This block is empty.");
  }
  return out;
}
