import Link from "next/link";
import type { Config, Field } from "@puckeditor/core";
import { Hero } from "@/components/home/hero";
import { BreakfastMenu } from "@/components/home/breakfast-menu";
import { FAQSection } from "@/components/home/faq-section";
import { MorningJourney } from "@/components/home/morning-journey";
import { MedCitySmilesSection } from "@/components/home/medcity-smiles-section";
import { PricingSection } from "@/components/home/pricing-section";
import { Cooking } from "@/components/sections/cooking";
import { Audiences } from "@/components/sections/audiences";
import { Vitals } from "@/components/sections/vitals";
import { PlanComparison } from "@/components/sections/plan-comparison";
import { NextSteps } from "@/components/sections/next-steps";
import { UpcomingSessions } from "@/components/sections/upcoming-sessions";
import * as s from "@/components/sections/page-sections";
import * as el from "@/components/sections/elements";
import { PhotoHero } from "@/components/layout/photo-hero";
import { ImageInput } from "@/components/content/image-input";
import { Pic, safeHref } from "@/components/builder/media";
import { BLOCK_DEFAULTS } from "@/components/builder/defaults";
import { ColourInput } from "@/components/builder/colour-field";
import { Styled } from "@/components/builder/styled";
import { BORDER_CHOICES, CORNER_CHOICES, SHADOW_CHOICES, SHOW_CHOICES, SPACE_CHOICES, STYLE_DEFAULTS } from "@/lib/block-style";
import type { LayoutBlockType } from "@/lib/layout";

/* Settings shown in the editor's right-hand panel. */
const line = (label: string): Field => ({ type: "text", label });
const long = (label: string): Field => ({ type: "textarea", label });
const choice = (label: string, options: [string, string][]): Field => ({
  type: "radio",
  label,
  options: options.map(([value, text]) => ({ value, label: text })),
});
const picture = (label = "Picture"): Field => ({
  type: "custom",
  label,
  render: ({ value, onChange, id }) => (
    <div>
      <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>{label}</p>
      <ImageInput id={id} value={typeof value === "string" ? value : ""} onChange={onChange} />
    </div>
  ),
});
const list = (label: string, arrayFields: Record<string, Field>, summary: string, blank: Record<string, string>): Field => ({
  type: "array",
  label,
  arrayFields,
  defaultItemProps: blank,
  getItemSummary: (item: Record<string, string>) => item[summary] || "New item",
});

const alt = line("Picture description (for screen readers)");
const buttonFields = { buttonLabel: line("Button text (leave empty to hide)"), buttonLink: line("Button link") };
const secondFields = { secondLabel: line("Second button text"), secondLink: line("Second button link") };
const imageFields = { image: picture(), imageAlt: alt };
const titleCopy = (label: string) => list(label, { title: line("Title"), copy: long("Text") }, "title", { title: "New", copy: "" });

type Props = Record<string, any>;

const colourField = (label: string): Field => ({
  type: "custom",
  label,
  render: ({ value, onChange, id }) => <ColourInput id={id} label={label} value={typeof value === "string" ? value : ""} onChange={onChange} />,
});

/** Colour, spacing and visibility, offered on every block. */
const STYLE_FIELDS: Record<string, Field> = {
  bg: colourField("Background colour"),
  textColor: colourField("Text colour"),
  padTop: choice("Extra space above", [...SPACE_CHOICES].map(([v, l]) => [v, l] as [string, string])),
  padBottom: choice("Extra space below", [...SPACE_CHOICES].map(([v, l]) => [v, l] as [string, string])),
  corners: choice("Corners", [...CORNER_CHOICES].map(([v, l]) => [v, l] as [string, string])),
  border: choice("Outline", [...BORDER_CHOICES].map(([v, l]) => [v, l] as [string, string])),
  borderColor: colourField("Outline colour"),
  shadow: choice("Shadow", [...SHADOW_CHOICES].map(([v, l]) => [v, l] as [string, string])),
  showOn: choice("Show on", [...SHOW_CHOICES].map(([v, l]) => [v, l] as [string, string])),
};

function block(type: LayoutBlockType, label: string, fields: Record<string, Field>, render: (p: Props) => React.ReactElement) {
  return {
    label,
    fields: { ...fields, ...STYLE_FIELDS },
    defaultProps: { ...STYLE_DEFAULTS, ...BLOCK_DEFAULTS[type] },
    render: (p: Props) => <Styled p={p}>{render(p)}</Styled>,
  };
}

const align = choice("Alignment", [["left", "Left"], ["center", "Centre"]]);
const align3 = choice("Alignment", [["left", "Left"], ["center", "Centre"], ["right", "Right"]]);
const buttonStyle = (label = "Style") =>
  choice(label, [["solid", "Orange"], ["green", "Green"], ["outline", "Outline"], ["link", "Link only"]]);
const column = (p: Props) => `mx-auto w-full max-w-3xl px-5 py-4 sm:px-8 ${p.align === "center" ? "text-center" : ""}`;

const components: Record<LayoutBlockType, ReturnType<typeof block>> = {
  Hero: block("Hero", "Big photo header", { title: line("Headline"), text: long("Text"), ...imageFields, ...buttonFields }, (p) => <Hero {...p} />),
  PageHero: block("PageHero", "Page photo header", { title: line("Headline"), text: long("Text"), ...imageFields }, (p) => (
    <PhotoHero compact title={p.title} text={p.text} image={p.image} alt={p.imageAlt} />
  )),
  WellbeingHero: block(
    "WellbeingHero",
    "Wellbeing header",
    { kicker: line("Small line at top"), title: line("Headline"), text: long("Text"), ...imageFields, ...buttonFields, ...secondFields },
    (p) => <s.WellbeingHero {...p} />
  ),
  Menu: block(
    "Menu",
    "Menu cards",
    {
      heading: line("Heading"),
      cards: list("Cards", { title: line("Title"), summary: long("Description"), image: picture(), imageAlt: alt }, "title", {
        title: "New dish",
        summary: "",
        image: "/images/stock/menu-oats.jpg",
        imageAlt: "",
      }),
      note: line("Note underneath"),
    },
    (p) => <BreakfastMenu {...p} />
  ),
  Cooking: block("Cooking", "How we cook", { heading: line("Heading"), items: titleCopy("Points"), ...imageFields }, (p) => <Cooking {...p} />),
  Journey: block("Journey", "Numbered steps with photo", { heading: line("Heading"), steps: titleCopy("Steps"), ...imageFields, ...buttonFields }, (p) => (
    <MorningJourney {...p} />
  )),
  Audiences: block(
    "Audiences",
    "Who we cook for",
    { heading: line("Heading"), intro: long("Introduction"), cards: titleCopy("Cards"), noteTitle: line("Note title"), note: long("Note") },
    (p) => <Audiences {...p} />
  ),
  MedCityTeaser: block("MedCityTeaser", "Dark photo and text", { heading: line("Heading"), text: long("Text"), ...imageFields, ...buttonFields }, (p) => (
    <MedCitySmilesSection {...p} />
  )),
  Vitals: block(
    "Vitals",
    "Monthly health checkup",
    { heading: line("Heading"), text: long("Text"), button: choice("Subscribe button", [["yes", "Show"], ["no", "Hide"]]) },
    (p) => <Vitals heading={p.heading} text={p.text} cta={p.button !== "no"} />
  ),
  Pricing: block(
    "Pricing",
    "Plans and prices",
    { heading: line("Heading"), text: long("Text"), pageTitle: choice("Use as the page's main heading", [["yes", "Yes"], ["no", "No"]]) },
    (p) => <PricingSection heading={p.heading} text={p.text} pageTitle={p.pageTitle === "yes"} />
  ),
  PlanComparison: block("PlanComparison", "Plan comparison table", {}, () => <PlanComparison />),
  NextSteps: block("NextSteps", "What happens next", {}, () => <NextSteps />),
  Faq: block(
    "Faq",
    "Questions and answers",
    { heading: line("Heading"), faqs: list("Questions", { q: line("Question"), a: long("Answer") }, "q", { q: "New question?", a: "" }) },
    (p) => <FAQSection {...p} />
  ),
  Beliefs: block("Beliefs", "Statement with three points", { heading: long("Statement"), items: titleCopy("Points") }, (p) => <s.Beliefs {...p} />),
  ImageText: block(
    "ImageText",
    "Photo beside text",
    {
      heading: line("Heading"),
      text: long("Text"),
      ...imageFields,
      imageSide: choice("Photo on the", [["left", "Left"], ["right", "Right"]]),
      background: choice("Background", [["sage", "Green tint"], ["white", "White"], ["none", "None"]]),
      ...buttonFields,
      ...secondFields,
    },
    (p) => <s.ImageText {...p} />
  ),
  CardRow: block("CardRow", "Row of cards", { heading: line("Heading"), text: long("Text"), cards: titleCopy("Cards") }, (p) => <s.CardRow {...p} />),
  NumberedList: block(
    "NumberedList",
    "Photo with numbered list",
    { heading: line("Heading"), items: list("Lines", { text: long("Text") }, "text", { text: "New line" }), ...imageFields },
    (p) => <s.NumberedList {...p} />
  ),
  BigList: block("BigList", "Large list", { heading: line("Heading"), items: titleCopy("Rows") }, (p) => <s.BigList {...p} />),
  Band: block("Band", "Wide banner", { heading: line("Heading"), text: long("Text"), ...buttonFields }, (p) => <s.Band {...p} />),
  CallToAction: block("CallToAction", "Centred call to action", { heading: line("Heading"), text: long("Text"), ...buttonFields, note: long("Small print") }, (p) => (
    <s.CallToAction {...p} />
  )),
  Contact: block("Contact", "Contact details and message form", { heading: line("Heading"), text: long("Text") }, (p) => <s.ContactSection {...p} />),
  SplitPanel: block("SplitPanel", "Text and photo panel", { heading: line("Heading"), text: long("Text"), ...imageFields, ...buttonFields }, (p) => (
    <s.SplitPanel {...p} />
  )),
  Sessions: block("Sessions", "Upcoming sessions (automatic)", {}, () => <UpcomingSessions />),
  Heading: block(
    "Heading",
    "Heading",
    { text: line("Text"), size: choice("Size", [["large", "Large"], ["medium", "Medium"], ["small", "Small"]]), align },
    (p) => (
      <div className={column(p)}>
        <h2
          className={`font-display leading-[1.02] text-ink ${
            p.size === "large" ? "text-[clamp(2.5rem,5.5vw,4.75rem)]" : p.size === "medium" ? "text-[clamp(2rem,3.5vw,3rem)]" : "text-2xl"
          }`}
        >
          {p.text}
        </h2>
      </div>
    )
  ),
  Text: block("Text", "Text", { text: long("Text"), size: choice("Text size", [["small", "Small"], ["normal", "Normal"], ["large", "Large"]]), align }, (p) => (
    <div className={column(p)}>
      <p className={`whitespace-pre-wrap leading-relaxed text-body ${p.size === "small" ? "text-base" : p.size === "large" ? "text-2xl" : "text-lg"}`}>{p.text}</p>
    </div>
  )),
  Picture: block("Picture", "Picture", { ...imageFields, width: choice("Width", [["narrow", "Narrow"], ["wide", "Wide"]]) }, (p) => (
    <div className={`mx-auto w-full px-5 py-4 sm:px-8 ${p.width === "narrow" ? "max-w-3xl" : "max-w-[90rem]"}`}>
      <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-paper-deep">
        <Pic src={p.image} alt={p.imageAlt} sizes="100vw" />
      </div>
    </div>
  )),
  Button: block(
    "Button",
    "Button",
    { label: line("Text"), link: line("Link (page, web address, tel: or mailto:)"), style: buttonStyle(), size: choice("Size", [["normal", "Normal"], ["large", "Large"]]), align: align3 },
    (p) => (
      <div className={`mx-auto flex w-full max-w-3xl px-5 py-4 sm:px-8 ${p.align === "center" ? "justify-center" : p.align === "right" ? "justify-end" : ""}`}>
        <el.LinkButton label={p.label} link={p.link} style={p.style} size={p.size} />
      </div>
    )
  ),
  Quote: block("Quote", "Quote", { text: long("Quote"), who: line("Who said it (optional)") }, (p) => (
    <div className={column(p)}>
      <blockquote className="rounded-3xl bg-sage p-8 font-display text-2xl leading-snug text-ink">
        {p.text}
        {p.who && <footer className="mt-3 font-sans text-base text-body">{p.who}</footer>}
      </blockquote>
    </div>
  )),
  ButtonRow: block(
    "ButtonRow",
    "Row of buttons",
    {
      buttons: list("Buttons (up to 3)", { label: line("Text"), link: line("Link"), style: buttonStyle() }, "label", { label: "Button", link: "/", style: "solid" }),
      align: align3,
    },
    (p) => <el.ButtonRow {...p} />
  ),
  ContactButtons: block(
    "ContactButtons",
    "WhatsApp, call and email buttons",
    {
      whatsapp: choice("WhatsApp button", [["yes", "Show"], ["no", "Hide"]]),
      call: choice("Call button", [["yes", "Show"], ["no", "Hide"]]),
      email: choice("Email button", [["yes", "Show"], ["no", "Hide"]]),
      message: long("Message written for WhatsApp"),
      align: align3,
    },
    (p) => <el.ContactButtons {...p} />
  ),
  Divider: block("Divider", "Dividing line", { width: choice("Width", [["narrow", "Narrow"], ["wide", "Wide"]]) }, (p) => <el.Divider {...p} />),
  TextColumns: block(
    "TextColumns",
    "Text in columns",
    { heading: line("Heading (optional)"), columns: titleCopy("Columns (2 or 3)") },
    (p) => <el.TextColumns {...p} />
  ),
  Gallery: block(
    "Gallery",
    "Photo gallery",
    {
      columns: choice("Columns", [["2", "Two"], ["3", "Three"]]),
      pictures: list("Pictures", { image: picture(), imageAlt: alt }, "imageAlt", { image: "/images/stock/hero-breakfast.jpg", imageAlt: "" }),
    },
    (p) => <el.Gallery {...p} />
  ),
  Video: block(
    "Video",
    "Video (YouTube or Vimeo)",
    { url: line("YouTube or Vimeo link"), title: line("Video title (for screen readers)"), caption: line("Caption (optional)") },
    (p) => <el.Video {...p} />
  ),
  Checklist: block(
    "Checklist",
    "Tick list",
    { heading: line("Heading (optional)"), items: list("Points", { text: line("Text") }, "text", { text: "New point" }) },
    (p) => <el.Checklist {...p} />
  ),
  Callout: block(
    "Callout",
    "Note box",
    { tone: choice("Colour", [["green", "Green"], ["warm", "Warm"]]), title: line("Title (optional)"), text: long("Text") },
    (p) => <el.Callout {...p} />
  ),
  Numbers: block(
    "Numbers",
    "Big numbers",
    {
      heading: line("Heading (optional)"),
      items: list("Numbers (up to 4)", { value: line("Number"), label: line("What it counts") }, "value", { value: "[Number]", label: "[What it counts]" }),
    },
    (p) => <el.Numbers {...p} />
  ),
  Table: block(
    "Table",
    "Table",
    {
      heading: line("Heading (optional)"),
      headA: line("First column title"),
      headB: line("Second column title"),
      headC: line("Third column title (leave empty for two columns)"),
      rows: list("Rows", { a: line("First column"), b: line("Second column"), c: line("Third column") }, "a", { a: "", b: "", c: "" }),
    },
    (p) => <el.Table {...p} />
  ),
  Spacer: block("Spacer", "Empty space", { size: choice("Height", [["small", "Small"], ["medium", "Medium"], ["large", "Large"]]) }, (p) => (
    <div aria-hidden="true" className={p.size === "small" ? "h-6" : p.size === "large" ? "h-32" : "h-16"} />
  )),
};

export const builderConfig: Config = {
  // The page itself has no settings; everything is edited block by block.
  root: { fields: {} },
  categories: {
    basics: { title: "Basics", components: ["Heading", "Text", "Picture", "Button", "Quote", "Spacer", "Divider", "Callout", "Checklist"] },
    elements: {
      title: "Buttons and extras",
      components: ["ButtonRow", "ContactButtons", "TextColumns", "Gallery", "Video", "Numbers", "Table"],
    },
    headers: { title: "Headers", components: ["Hero", "PageHero", "WellbeingHero"] },
    sections: {
      title: "Sections",
      components: ["ImageText", "SplitPanel", "MedCityTeaser", "CardRow", "Beliefs", "BigList", "NumberedList", "Journey", "Band", "CallToAction", "Faq"],
    },
    business: {
      title: "Humming Drops",
      components: ["Menu", "Cooking", "Audiences", "Vitals", "Pricing", "PlanComparison", "NextSteps", "Contact", "Sessions"],
    },
  },
  components,
};
