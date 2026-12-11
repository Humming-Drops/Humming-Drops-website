import type { ContentFieldDefinition, ContentFieldType } from "@/lib/content-validation";

const f = (
  key: string,
  label: string,
  type: ContentFieldType,
  required = false,
  maxLength?: number,
  helpText?: string
): ContentFieldDefinition => ({ key, label, type, required, ...(maxLength ? { maxLength } : {}), ...(helpText ? { helpText } : {}) });

const link = [f("ctaLabel", "Button text", "text", false, 40), f("ctaUrl", "Button link", "url", false, undefined, "A full address starting with https://")];

/**
 * Templates added after the first two. drizzle/0011_more_content_templates.sql
 * inserts the same definitions into the database.
 */
export const EXTRA_CONTENT_TEMPLATES = [
  {
    slug: "article",
    name: "Article",
    description: "A story or health tip with a summary, picture, two sections and a pull quote.",
    schema: {
      fields: [
        f("heading", "Heading", "text", true, 150),
        f("summary", "Summary", "richtext", true, 300),
        f("imageUrl", "Image URL", "image_url"),
        f("section1Title", "First section title", "text", false, 100),
        f("section1Body", "First section", "richtext", true, 3000),
        f("section2Title", "Second section title", "text", false, 100),
        f("section2Body", "Second section", "richtext", false, 3000),
        f("quote", "Pull quote", "text", false, 200),
      ],
    },
  },
  {
    slug: "offer",
    name: "Offer",
    description: "A promotion with a large headline, what is included, dates and a button.",
    schema: {
      fields: [
        f("headline", "Headline", "text", true, 100),
        f("body", "Details", "richtext", true, 600),
        f("point1", "Included, line 1", "text", false, 100),
        f("point2", "Included, line 2", "text", false, 100),
        f("point3", "Included, line 3", "text", false, 100),
        f("validity", "Valid until", "text", false, 80),
        ...link,
      ],
    },
  },
  {
    slug: "event",
    name: "Community Session",
    description: "A MedCity Smiles seminar, class or live session, with date, time and place.",
    schema: {
      fields: [
        f("heading", "Session name", "text", true, 120),
        f("date", "Date", "text", true, 60),
        f("time", "Time", "text", true, 60),
        f("place", "Place", "text", true, 120),
        f("host", "Led by", "text", false, 100),
        f("body", "What happens", "richtext", true, 1500),
        ...link,
      ],
    },
  },
  {
    slug: "weekly-menu",
    name: "Weekly Menu",
    description: "What is cooking, Monday to Saturday.",
    schema: {
      fields: [
        f("heading", "Heading", "text", true, 100),
        f("intro", "Introduction", "richtext", false, 300),
        f("monday", "Monday", "text", true, 120),
        f("tuesday", "Tuesday", "text", true, 120),
        f("wednesday", "Wednesday", "text", true, 120),
        f("thursday", "Thursday", "text", true, 120),
        f("friday", "Friday", "text", true, 120),
        f("saturday", "Saturday", "text", true, 120),
      ],
    },
  },
  {
    slug: "faq",
    name: "Questions and Answers",
    description: "Up to five common questions with their answers.",
    schema: {
      fields: [
        f("heading", "Heading", "text", true, 100),
        f("intro", "Introduction", "richtext", false, 300),
        ...[1, 2, 3, 4, 5].flatMap((n) => [
          f(`question${n}`, `Question ${n}`, "text", n === 1, 150),
          f(`answer${n}`, `Answer ${n}`, "richtext", n === 1, 800),
        ]),
      ],
    },
  },
  {
    slug: "delivery-notice",
    name: "Delivery Notice",
    description: "A holiday, delay or area change that subscribers need to know about.",
    schema: {
      fields: [
        f("heading", "Heading", "text", true, 120),
        f("dates", "Dates affected", "text", true, 80),
        f("areas", "Areas affected", "text", false, 200),
        f("body", "What is happening", "richtext", true, 800),
        f("action", "What subscribers should do", "richtext", false, 400),
      ],
    },
  },
];

/** Placeholder text for the preview. Square brackets mark facts staff must fill in. */
export const SAMPLE_CONTENT: Record<string, Record<string, unknown>> = {
  "page-builder": {
    heading: "[Page heading]",
    blocks: [
      { type: "text", text: "Start with a short introduction." },
      { type: "heading", text: "A section heading" },
      { type: "text", text: "Add, remove and reorder blocks to build the page." },
      { type: "quote", text: "Small, positive choices, every day." },
    ],
  },
  "announcement-banner": {
    headline: "[Your announcement]",
    body: "Tell subscribers what is changing and when, in one or two short sentences.",
  },
  "simple-page": {
    heading: "[Page heading]",
    body: "Write your page here.\n\nLeave a blank line between paragraphs.",
  },
  article: {
    heading: "Five minutes to a calmer morning",
    summary: "A short routine to try before breakfast.",
    section1Title: "Start with your breath",
    section1Body: "Sit comfortably and take five slow breaths before you look at your phone.",
    section2Title: "Eat without rushing",
    section2Body: "Give your breakfast a few quiet minutes. Notice the taste and how you feel.",
    quote: "Small, positive choices, every day.",
  },
  offer: {
    headline: "[Offer name]",
    body: "Describe the offer and who can use it.",
    point1: "[What is included]",
    point2: "[Second benefit]",
    validity: "[End date]",
  },
  event: {
    heading: "[Session name]",
    date: "[Date]",
    time: "[Time]",
    place: "Berrybeats Cafe, Bangalore",
    host: "[Name of the person leading]",
    body: "Say what people will do, and whether they need to bring anything.",
  },
  "weekly-menu": {
    heading: "This week's breakfast",
    intro: "Cooked fresh each morning.",
    monday: "[Dish]",
    tuesday: "[Dish]",
    wednesday: "[Dish]",
    thursday: "[Dish]",
    friday: "[Dish]",
    saturday: "[Dish]",
  },
  faq: {
    heading: "Your questions, answered",
    question1: "How do I pause my subscription?",
    answer1: "Send us a pause request on WhatsApp in advance. Our team confirms it before it takes effect.",
    question2: "[Another question]",
    answer2: "[Your answer]",
  },
  "delivery-notice": {
    heading: "A change to your delivery",
    dates: "[Dates]",
    areas: "[Areas]",
    body: "Explain what is changing and why.",
    action: "Message us on WhatsApp if you have a question.",
  },
};
