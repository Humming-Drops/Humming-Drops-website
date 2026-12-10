export type BrandMode = "humming" | "medcity";

export interface NavItem {
  label: string;
  href: string;
  badge?: string;
}

export interface NavCTA {
  label: string;
  href: string;
}

export interface BrandNavConfig {
  mode: BrandMode;
  name: string;
  tagline: string;
  logoSrc: string;
  logoAlt: string;
  navItems: NavItem[];
  primaryCTA: NavCTA;
}

export const HUMMING_DROPS_NAV: BrandNavConfig = {
  mode: "humming",
  name: "Humming Drops",
  tagline: "Healthy Drops, Healthier you",
  logoSrc: "/images/humming-drops-logo.png",
  logoAlt: "Humming Drops Official Logo",
  navItems: [
    { label: "Menu", href: "/#menu" },
    { label: "How it works", href: "/#journey" },
    { label: "Plans", href: "/plans" },
    { label: "MedCity Smiles", href: "/medcity-smiles" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  primaryCTA: {
    label: "Subscribe Now",
    href: "/subscribe",
  },
};

export const MEDCITY_SMILES_NAV: BrandNavConfig = {
  mode: "medcity",
  name: "MedCity Smiles",
  tagline: "Fuel Your Brain, Calm Your Mind",
  logoSrc: "/images/medcity-smiles-logo.png",
  logoAlt: "MedCity Smiles Community Logo",
  navItems: [
    { label: "Mind & Wellbeing", href: "/medcity-smiles#why-medcity" },
    { label: "Health Vitals", href: "/medcity-smiles#vitals" },
    { label: "Breakfast Plans", href: "/plans" },
    { label: "About", href: "/about" },
    { label: "Humming Drops", href: "/" },
  ],
  primaryCTA: {
    label: "Join Community",
    href: "/subscribe",
  },
};

export const SHARED_FOOTER_CONFIG = {
  phone: "8618902810",
  whatsapp: "8618902810",
  email: "hummingdrops@gmail.com",
  website: "www.hummingdrops.com",
  location: "Berrybeats Cafe, Bangalore",
  partners: "In partnership with Berrybeats Cafe & MedCity Health Labs",
};
