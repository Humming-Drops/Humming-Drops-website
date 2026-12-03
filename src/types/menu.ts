/**
 * Breakfast menu — single source of truth for the homepage menu section.
 *
 * ┌──────────────────────────────────────────────────────────────────────────┐
 * │ PLACEHOLDER — CLIENT CONTENT REQUIRED                                    │
 * │ The client asked (2026-12-03) for the revised breakfast-bowl and oats    │
 * │ menu with ingredients and verified calorie counts, but has not supplied  │
 * │ the dish names, ingredient lists or nutrition values yet. Every item     │
 * │ below with `isPlaceholder: true` must be replaced with real data.        │
 * │                                                                          │
 * │ To update: edit the `items` arrays. Set `isPlaceholder: false`, fill     │
 * │ `name`, `description`, `ingredients`, and add `nutrition` ONLY when the  │
 * │ values have been verified (leave it `null` otherwise — the UI then says  │
 * │ "being verified" instead of showing a number).                           │
 * └──────────────────────────────────────────────────────────────────────────┘
 *
 * Confirmed by the client (2026-12-03): the menu is breakfast bowls and oats
 * meals, cooked with olive oil, natural ingredients and mild spices.
 */

export interface VerifiedNutrition {
  /** kcal per serving — only set once verified. */
  calories: number;
  proteinG?: number;
  fibreG?: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  ingredients: string[];
  nutrition: VerifiedNutrition | null;
  isPlaceholder: boolean;
}

export interface MenuCategory {
  id: "breakfast-bowls" | "oats-meals";
  title: string;
  summary: string;
  image: { src: string; alt: string };
  items: MenuItem[];
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "breakfast-bowls",
    title: "Breakfast Bowls",
    summary:
      "Wholesome, balanced bowls cooked with olive oil, natural ingredients and mild spices, made fresh each morning.",
    image: {
      src: "/images/stock/menu-breakfast-bowl.jpg",
      alt: "A wholesome breakfast bowl with grains, legumes and vegetables (representative photo)",
    },
    items: [
      {
        id: "bowl-1",
        name: "Breakfast Bowl — Option 1",
        description: "Dish name and description coming soon.",
        ingredients: [],
        nutrition: null,
        isPlaceholder: true,
      },
      {
        id: "bowl-2",
        name: "Breakfast Bowl — Option 2",
        description: "Dish name and description coming soon.",
        ingredients: [],
        nutrition: null,
        isPlaceholder: true,
      },
    ],
  },
  {
    id: "oats-meals",
    title: "Oats Meals",
    summary:
      "Hearty oats meals made with natural ingredients: a comforting, fibre-rich way to start the day without the morning rush.",
    image: {
      src: "/images/stock/menu-oats.jpg",
      alt: "A bowl of oats topped with nuts and berries (representative photo)",
    },
    items: [
      {
        id: "oats-1",
        name: "Oats Meal — Option 1",
        description: "Dish name and description coming soon.",
        ingredients: [],
        nutrition: null,
        isPlaceholder: true,
      },
      {
        id: "oats-2",
        name: "Oats Meal — Option 2",
        description: "Dish name and description coming soon.",
        ingredients: [],
        nutrition: null,
        isPlaceholder: true,
      },
    ],
  },
];

/** Cooking principles confirmed by the client (2026-12-03). */
export const COOKING_PRINCIPLES = [
  {
    id: "olive-oil",
    title: "Cooked in olive oil",
    copy: "We cook with olive oil as our everyday oil.",
  },
  {
    id: "natural",
    title: "Natural ingredients",
    copy: "Real, recognisable ingredients, prepared fresh each morning.",
  },
  {
    id: "mild-spices",
    title: "Mild spices",
    copy: "Gently seasoned for flavour, never overpowering.",
  },
] as const;
