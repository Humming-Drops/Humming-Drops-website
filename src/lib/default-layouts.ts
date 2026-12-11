import type { Layout, LayoutBlockType, SitePageId } from "@/lib/layout";
import type { SiteText } from "@/lib/site-text";
import { BLOCK_DEFAULTS } from "@/components/builder/defaults";
import { menuDefaults } from "@/components/home/breakfast-menu";

type Entry = LayoutBlockType | [LayoutBlockType, Record<string, unknown>];

const layout = (entries: Entry[]): Layout => ({
  root: { props: {} },
  content: entries.map((entry, i) => {
    const [type, props] = Array.isArray(entry) ? entry : [entry, {}];
    return { type, props: { id: `${type}-${i}`, ...BLOCK_DEFAULTS[type], ...props } };
  }),
});

/**
 * Each page as it looks before anyone edits it.
 * Text previously saved under "Edit home page text" carries over.
 */
export function defaultLayout(page: SitePageId, text: SiteText): Layout {
  const faq: Entry = ["Faq", { faqs: text.faqs }];
  switch (page) {
    case "home":
      return layout([
        ["Hero", { title: text.heroTitle, text: text.heroText }],
        ["Menu", { heading: text.menuHeading, cards: menuDefaults.cards.map((card, i) => ({ ...card, ...text.menu[i] })) }],
        "Cooking",
        "Journey",
        "Audiences",
        "MedCityTeaser",
        "Vitals",
        "Pricing",
        faq,
      ]);
    case "plans":
      return layout([["Pricing", { pageTitle: "yes" }], "PlanComparison", "NextSteps", faq]);
    case "medcity-smiles":
      return layout([
        "WellbeingHero",
        "CardRow",
        "Sessions",
        "NumberedList",
        "BigList",
        "Band",
        ["Vitals", { button: "no" }],
        "CallToAction",
      ]);
    case "about":
      return layout(["PageHero", "Beliefs", "Cooking", "Audiences", "ImageText"]);
    case "contact":
      return layout(["Contact", "SplitPanel", faq]);
  }
}
