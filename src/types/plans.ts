export type PlanTier = "standard" | "premium";

export interface PlanInclusion {
  title: string;
  frequency: string;
  isPremiumOnly?: boolean;
}

export interface SubscriptionPlan {
  id: PlanTier;
  name: string;
  monthlyPriceINR: number;
  tagline: string;
  isRecommended?: boolean;
  /** What arrives at the door. Both tiers get the same daily breakfast meal. */
  mealInclusions: PlanInclusion[];
  communityAndHealthPerks: string[];
  premiumPerks?: string[];
}

/**
 * Single source of truth for plans, prices and inclusions (2026-12 repositioning).
 *
 * Prices (₹3,500 / ₹4,000) are from the client brochure and were re-confirmed by the
 * owner on 2026-12-03. The old fruit/vegetable/salad/sprouts/dry-fruit box was retired:
 * both plans now include the same freshly prepared breakfast meal (rotating breakfast
 * bowls and oats meals, see `src/types/menu.ts`). Premium is distinguished only by its
 * brochure extras (MedCity Labs discounts, Healthy Juice Drops by CARE by Berrybeats).
 */
const SHARED_MEAL_INCLUSIONS: PlanInclusion[] = [
  { title: "Freshly Prepared Breakfast Meal", frequency: "Every delivery day" },
  { title: "Rotating Breakfast Bowls & Oats Meals", frequency: "Planned weekly menu" },
];

const SHARED_PERKS = [
  "Free Membership to MedCity Smiles Community",
  "Free Monthly Health Checkup (Blood Sugar, Cholesterol, Blood Pressure)",
  "Access to community of doctors & clinical nutritionists",
];

export const OFFICIAL_PLANS: Record<PlanTier, SubscriptionPlan> = {
  standard: {
    id: "standard",
    name: "Standard",
    monthlyPriceINR: 3500,
    tagline: "A freshly prepared breakfast meal every delivery day, with MedCity Smiles and monthly health checks",
    mealInclusions: SHARED_MEAL_INCLUSIONS,
    communityAndHealthPerks: SHARED_PERKS,
  },
  premium: {
    id: "premium",
    name: "Premium",
    monthlyPriceINR: 4000,
    tagline: "Everything in Standard plus Healthy Juice Drops & MedCity Labs discounts",
    isRecommended: true,
    mealInclusions: SHARED_MEAL_INCLUSIONS,
    communityAndHealthPerks: SHARED_PERKS,
    premiumPerks: [
      "Exclusive MedCity Labs Benefits (Discounts on selected health packages)",
      "Special Healthy Juice Drops curated by Humming Drops & CARE by Berrybeats (on selected dates)",
    ],
  },
};
