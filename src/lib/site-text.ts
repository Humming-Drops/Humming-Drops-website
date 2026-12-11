/** Website text that staff can edit. These defaults show until something is saved. */
export interface SiteText {
  heroTitle: string;
  heroText: string;
  menuHeading: string;
  menu: { title: string; summary: string }[];
  faqs: { q: string; a: string }[];
}

export const DEFAULT_SITE_TEXT: SiteText = {
  heroTitle: "Breakfast, made this morning",
  heroText: "Fresh bowls and oats, cooked in Bangalore and at your door by 7:30. From ₹3,500 a month.",
  menuHeading: "Simple food, made properly",
  menu: [
    {
      title: "Breakfast Bowls",
      summary: "Wholesome, balanced bowls cooked with olive oil, natural ingredients and mild spices, made fresh each morning.",
    },
    { title: "Oats Meals", summary: "" },
    { title: "Cooked with care", summary: "Olive oil, natural ingredients and mild spices in everything we make." },
  ],
  faqs: [],
};

export const MAX_FAQS = 15;

/** Returns an error message, or the cleaned value. */
export function parseSiteText(input: unknown): { value: SiteText } | { error: string } {
  const body = (input ?? {}) as Record<string, unknown>;
  const str = (v: unknown, max: number) => (typeof v === "string" && v.trim() && v.length <= max ? v.trim() : null);

  const heroTitle = str(body.heroTitle, 60);
  const heroText = str(body.heroText, 200);
  const menuHeading = str(body.menuHeading, 60);
  if (!heroTitle) return { error: "The main headline needs 1 to 60 characters." };
  if (!heroText) return { error: "The text under the headline needs 1 to 200 characters." };
  if (!menuHeading) return { error: "The menu heading needs 1 to 60 characters." };

  const menuInput = Array.isArray(body.menu) ? body.menu : [];
  if (menuInput.length !== DEFAULT_SITE_TEXT.menu.length) return { error: "The menu needs all three cards." };
  const menu = menuInput.map((m) => ({ title: str(m?.title, 40), summary: str(m?.summary, 200) }));
  if (menu.some((m) => !m.title || !m.summary)) {
    return { error: "Each menu card needs a title (up to 40) and a description (up to 200)." };
  }

  const faqInput = Array.isArray(body.faqs) ? body.faqs : [];
  if (faqInput.length < 1 || faqInput.length > MAX_FAQS) return { error: `Keep 1 to ${MAX_FAQS} questions.` };
  const faqs = faqInput.map((f) => ({ q: str(f?.q, 150), a: str(f?.a, 800) }));
  if (faqs.some((f) => !f.q || !f.a)) return { error: "Each question needs a question (up to 150) and an answer (up to 800)." };

  return { value: { heroTitle, heroText, menuHeading, menu, faqs } as SiteText };
}
