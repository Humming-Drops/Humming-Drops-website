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
    if (block.type === "Video" && !text(block.props.url)) add("The video has no link yet.");
    if (block.type === "Video" && text(block.props.url) && !text(block.props.title)) add("The video has no title for screen readers.");
    if ((block.type === "Heading" || block.type === "Text") && !text(block.props.text)) add("This block is empty.");
  }
  return out;
}
