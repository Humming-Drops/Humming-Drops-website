/** Page types. The type decides where a published page also appears on the site. */
import { BLOCK_DEFAULTS } from "@/components/builder/defaults";
import { SAMPLE_CONTENT } from "@/lib/content-templates";
import type { Layout, LayoutBlock, LayoutBlockType } from "@/lib/layout";

export const PAGE_KINDS = {
  page: { label: "Blank page", where: "Its own web address and the Journal." },
  article: { label: "Article", where: "Its own web address and the Journal." },
  offer: { label: "Offer", where: "Its own web address and the Journal." },
  event: { label: "Community session", where: "Also listed on MedCity Smiles under Coming up." },
  "weekly-menu": { label: "Weekly menu", where: "Its own web address and the Journal." },
  faq: { label: "Questions and answers", where: "Its own web address and the Journal." },
  "announcement-banner": { label: "Announcement banner", where: "Shown as a bar across the top of the site." },
  "delivery-notice": { label: "Delivery notice", where: "Shown as a bar across the top of the site." },
} as const;
export type PageKind = keyof typeof PAGE_KINDS;
export const isPageKind = (value: unknown): value is PageKind => typeof value === "string" && Object.hasOwn(PAGE_KINDS, value);
export const BANNER_KINDS: PageKind[] = ["announcement-banner", "delivery-notice"];

const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

/** The type of a stored page, including pages made with the old templates. */
export function kindOf(templateSlug: string, data: Record<string, unknown>): PageKind {
  if (templateSlug === "visual-page") return isPageKind(data.kind) ? data.kind : "page";
  return isPageKind(templateSlug) ? templateSlug : "page";
}

/** Turns the fields of an old template into editor blocks, so nothing is lost. */
export function toLayout(templateSlug: string, data: Record<string, unknown>): Layout {
  const content: LayoutBlock[] = [];
  const add = (type: LayoutBlockType, props: Record<string, unknown>) =>
    content.push({ type, props: { id: `${type}-${content.length}`, ...BLOCK_DEFAULTS[type], ...props } });
  const heading = (value: unknown, size = "large") => text(value) && add("Heading", { text: text(value), size });
  const para = (value: unknown) => text(value) && add("Text", { text: text(value) });
  const button = (label: unknown, link: unknown) => text(link) && add("Button", { label: text(label) || "Learn more", link: text(link) });
  const picture = (src: unknown) => text(src) && add("Picture", { image: text(src), imageAlt: text(data.heading), width: "narrow" });

  heading(data.heading ?? data.headline);
  switch (templateSlug) {
    case "article":
      para(data.summary);
      picture(data.imageUrl);
      for (const n of [1, 2]) {
        heading(data[`section${n}Title`], "small");
        para(data[`section${n}Body`]);
      }
      if (text(data.quote)) add("Quote", { text: text(data.quote) });
      break;
    case "offer": {
      para(data.body);
      para([data.point1, data.point2, data.point3].map(text).filter(Boolean).map((p) => `• ${p}`).join("\n"));
      button(data.ctaLabel, data.ctaUrl);
      if (text(data.validity)) para(`Valid until ${text(data.validity)}`);
      break;
    }
    case "event": {
      // Date, time and place are page settings, shown by the page itself.
      if (text(data.host)) para(`Led by: ${text(data.host)}`);
      para(data.body);
      button(data.ctaLabel, data.ctaUrl);
      break;
    }
    case "weekly-menu":
      para(data.intro);
      for (const day of ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]) {
        if (!text(data[day.toLowerCase()])) continue;
        heading(day, "small");
        para(data[day.toLowerCase()]);
      }
      break;
    case "faq": {
      para(data.intro);
      const faqs = [1, 2, 3, 4, 5]
        .map((n) => ({ q: text(data[`question${n}`]), a: text(data[`answer${n}`]) }))
        .filter((f) => f.q);
      if (faqs.length) add("Faq", { heading: "Questions", faqs });
      break;
    }
    case "delivery-notice":
      para([data.dates, data.areas].map(text).filter(Boolean).join(", "));
      para(data.body);
      if (text(data.action)) {
        heading("What to do", "small");
        para(data.action);
      }
      break;
    case "page-builder":
      for (const b of Array.isArray(data.blocks) ? (data.blocks as Record<string, unknown>[]) : []) {
        if (b.type === "heading") heading(b.text, "medium");
        else if (b.type === "text") para(b.text);
        else if (b.type === "image") add("Picture", { image: text(b.url), imageAlt: text(b.text), width: "narrow" });
        else if (b.type === "button") button(b.text, b.url);
        else if (b.type === "quote") add("Quote", { text: text(b.text) });
        else if (b.type === "question") add("Faq", { heading: "", faqs: [{ q: text(b.text), a: text(b.extra) }] });
      }
      break;
    default:
      picture(data.imageUrl);
      para(data.body);
      button(data.ctaLabel, data.ctaUrl);
  }
  if (content.length === 0) add("Heading", { text: "Untitled page" });
  return { root: { props: {} }, content };
}

/** What a new page of this type starts with. */
export function starterLayout(kind: PageKind, title: string): Layout {
  if (kind === "page") return toLayout("page", { heading: title, body: "Write something here." });
  const sample: Record<string, unknown> = { ...SAMPLE_CONTENT[kind] };
  return toLayout(kind, { ...sample, ...("headline" in sample ? { headline: title } : { heading: title }) });
}

/** A short line for the Journal list. */
export function summaryOf(data: Record<string, unknown>): string {
  const layout = data.layout as Layout | undefined;
  const fromBlocks = layout?.content?.find((b) => b.type === "Text")?.props.text;
  const value = [data.summary, data.intro, data.body, fromBlocks].map(text).find(Boolean) ?? "";
  return value.length > 140 ? `${value.slice(0, 140).trim()}…` : value;
}
