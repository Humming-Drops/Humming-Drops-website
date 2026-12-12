import { heroDefaults } from "@/components/home/hero";
import { menuDefaults } from "@/components/home/breakfast-menu";
import { faqDefaults } from "@/components/home/faq-section";
import { journeyDefaults } from "@/components/home/morning-journey";
import { medcityTeaserDefaults } from "@/components/home/medcity-smiles-section";
import { pricingDefaults } from "@/components/home/pricing-section";
import { cookingDefaults } from "@/components/sections/cooking";
import { audiencesDefaults } from "@/components/sections/audiences";
import { vitalsDefaults } from "@/components/sections/vitals";
import * as s from "@/components/sections/page-sections";
import * as el from "@/components/sections/elements";
import type { LayoutBlockType } from "@/lib/layout";

export const pageHeroDefaults = {
  title: "Good mornings, made easy",
  text: "We started in Bangalore because looking after yourself shouldn't be a struggle.",
  image: "/images/stock/about-meal.jpg",
  imageAlt: "An open breakfast box with upma, cut fruit, sprouts and oats (illustration)",
};

/** Starting content of every block, so the editor's boxes are never empty. */
export const BLOCK_DEFAULTS: Record<LayoutBlockType, Record<string, unknown>> = {
  Hero: heroDefaults,
  PageHero: pageHeroDefaults,
  WellbeingHero: s.wellbeingHeroDefaults,
  Menu: menuDefaults,
  Cooking: cookingDefaults,
  Journey: journeyDefaults,
  Audiences: audiencesDefaults,
  MedCityTeaser: medcityTeaserDefaults,
  Vitals: { ...vitalsDefaults, button: "yes" },
  Pricing: { ...pricingDefaults, pageTitle: "no" },
  PlanComparison: {},
  NextSteps: {},
  Faq: faqDefaults,
  Beliefs: s.beliefsDefaults,
  ImageText: s.imageTextDefaults,
  CardRow: s.cardsDefaults,
  NumberedList: s.numberedDefaults,
  BigList: s.habitsDefaults,
  Band: s.bandDefaults,
  CallToAction: s.callToActionDefaults,
  Contact: s.contactDefaults,
  SplitPanel: s.kitchenDefaults,
  Sessions: {},
  Heading: { text: "A new heading", size: "large", align: "left" },
  Text: { text: "Write something here.", size: "normal", align: "left" },
  Picture: { image: "/images/stock/hero-breakfast.jpg", imageAlt: "", width: "wide" },
  Button: { label: "Button", link: "/subscribe", style: "solid", size: "normal", align: "left" },
  Quote: { text: "Small, positive choices, every day.", who: "" },
  Spacer: { size: "medium" },
  ButtonRow: el.buttonRowDefaults,
  ContactButtons: el.contactButtonsDefaults,
  Divider: el.dividerDefaults,
  TextColumns: el.textColumnsDefaults,
  Gallery: el.galleryDefaults,
  Video: el.videoDefaults,
  Checklist: el.checklistDefaults,
  Callout: el.calloutDefaults,
  Numbers: el.numbersDefaults,
  Table: el.tableDefaults,
};
