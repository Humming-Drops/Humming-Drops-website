/** The editable look of the public site. Safe to import on the server and the client. */
export const THEME_COLORS = [
  { key: "primary", label: "Main colour (buttons, highlights)" },
  { key: "dark", label: "Dark sections and footer" },
  { key: "accent", label: "Bright button on dark sections" },
  { key: "tint", label: "Soft tinted sections" },
  { key: "background", label: "Page background" },
  { key: "ink", label: "Headings" },
  { key: "body", label: "Body text" },
] as const;
export type ThemeColor = (typeof THEME_COLORS)[number]["key"];

export const HEADING_FONTS = {
  default: { label: "Instrument Sans (original)", stack: "" },
  clean: { label: "Inter", stack: "var(--font-sans)" },
  serif: { label: "Serif", stack: "Georgia, 'Times New Roman', serif" },
  rounded: { label: "Rounded", stack: "ui-rounded, 'Segoe UI', 'Trebuchet MS', sans-serif" },
} as const;

export interface Theme {
  colors: Record<ThemeColor, string>;
  headingFont: keyof typeof HEADING_FONTS;
  logo: string;
  menu: { label: string; href: string }[];
  buttonLabel: string;
  footerName: string;
}

export const DEFAULT_THEME: Theme = {
  colors: {
    primary: "#144518",
    dark: "#0a240c",
    accent: "#ddf25b",
    tint: "#dbe5d5",
    background: "#f4f3ea",
    ink: "#1e2b24",
    body: "#4a5a52",
  },
  headingFont: "default",
  logo: "/images/humming-drops-wordmark.png",
  menu: [
    { label: "Menu", href: "/#menu" },
    { label: "Plans", href: "/plans" },
    { label: "Wellbeing", href: "/medcity-smiles" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  buttonLabel: "Subscribe",
  footerName: "Humming Drops",
};

const HEX = /^#[0-9a-f]{6}$/i;
const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const darken = (hex: string, amount: number) => channels(hex).map((c) => Math.round(c * (1 - amount))).join(" ");

/** CSS for whatever differs from the original. Colours are strict hex, so nothing else can be injected. */
export function themeCss(theme: Theme): string {
  const vars: string[] = [];
  for (const { key } of THEME_COLORS) {
    const value = theme.colors[key];
    if (!HEX.test(value) || value.toLowerCase() === DEFAULT_THEME.colors[key]) continue;
    vars.push(`--c-${key}:${channels(value).join(" ")}`);
    if (key === "primary") vars.push(`--c-primary-hover:${darken(value, 0.3)}`);
    if (key === "accent") vars.push(`--c-accent-hover:${darken(value, 0.08)}`);
  }
  const font = HEADING_FONTS[theme.headingFont]?.stack;
  if (font) vars.push(`--font-display:${font}`);
  // Repeated selector so it wins over the font class on <html>.
  return vars.length ? `:root:root:root{${vars.join(";")}}` : "";
}

/** Returns an error message, or the cleaned theme. */
export function parseTheme(input: unknown): { value: Theme } | { error: string } {
  const body = (input ?? {}) as Partial<Theme>;
  const colors = {} as Theme["colors"];
  for (const { key, label } of THEME_COLORS) {
    const value = body.colors?.[key];
    if (typeof value !== "string" || !HEX.test(value)) return { error: `Pick a colour for: ${label}.` };
    colors[key] = value.toLowerCase();
  }
  if (!body.headingFont || !Object.hasOwn(HEADING_FONTS, body.headingFont)) return { error: "Pick a heading font." };
  const str = (v: unknown, max: number) => (typeof v === "string" && v.trim() && v.length <= max ? v.trim() : null);
  const logo = str(body.logo, 500);
  if (!logo || !/^(\/(?!\/)|https:\/\/)/.test(logo)) return { error: "Choose a logo." };
  const buttonLabel = str(body.buttonLabel, 24);
  const footerName = str(body.footerName, 60);
  if (!buttonLabel) return { error: "The header button needs 1 to 24 characters." };
  if (!footerName) return { error: "The footer name needs 1 to 60 characters." };
  const menu = Array.isArray(body.menu) ? body.menu : [];
  if (menu.length < 1 || menu.length > 6) return { error: "Keep 1 to 6 menu links." };
  const links = menu.map((m) => ({ label: str(m?.label, 24), href: str(m?.href, 200) }));
  if (links.some((l) => !l.label || !l.href || !/^(\/(?!\/)|https:\/\/)/.test(l.href))) {
    return { error: "Each menu link needs a name and an address starting with / or https://" };
  }
  return { value: { colors, headingFont: body.headingFont, logo, buttonLabel, footerName, menu: links as Theme["menu"] } };
}
