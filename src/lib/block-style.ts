import { DEFAULT_THEME } from "@/lib/theme";

/** Colour, spacing and visibility settings that every block in the editor shares. Safe on server and client. */
export const COLOUR_CHOICES = [
  { value: "white", label: "White" },
  { value: "background", label: "Page background" },
  { value: "tint", label: "Soft green" },
  { value: "primary", label: "Main green" },
  { value: "dark", label: "Dark green" },
  { value: "accent", label: "Bright lime" },
  { value: "ink", label: "Heading text" },
  { value: "body", label: "Body text" },
] as const;
export type ColourToken = (typeof COLOUR_CHOICES)[number]["value"];

const HEX = /^#[0-9a-fA-F]{6}$/;
export const isHex = (v: unknown): v is string => typeof v === "string" && HEX.test(v);
const isToken = (v: unknown): v is ColourToken => COLOUR_CHOICES.some((c) => c.value === v);
/** A value that is allowed in a saved page: empty, a brand colour name, or a #rrggbb code. */
export const isColourValue = (v: unknown) => v === undefined || v === "" || isHex(v) || isToken(v);

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** The CSS colour for a saved value. Brand colours follow the site theme. */
export function colourCss(value: unknown): string | undefined {
  if (isHex(value)) return value;
  if (value === "white") return "#ffffff";
  if (isToken(value)) return `rgb(var(--c-${value}, ${rgb(DEFAULT_THEME.colors[value as keyof typeof DEFAULT_THEME.colors]).join(" ")}))`;
  return undefined;
}

/** A hex code for contrast checks, using the original brand colours for named ones. */
export function colourHex(value: unknown): string | undefined {
  if (isHex(value)) return value;
  if (value === "white") return "#ffffff";
  if (isToken(value)) return DEFAULT_THEME.colors[value as keyof typeof DEFAULT_THEME.colors];
  return undefined;
}

const luminance = (hex: string) => {
  const [r, g, b] = rgb(hex).map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
/** WCAG contrast ratio between two #rrggbb colours, from 1 to 21. */
export function contrastRatio(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

export const SPACE_CHOICES = [
  ["none", "None"],
  ["small", "Small"],
  ["medium", "Medium"],
  ["large", "Large"],
] as const;
export const SPACE_REM: Record<string, number> = { none: 0, small: 1.5, medium: 4, large: 8 };
export const SHOW_CHOICES = [
  ["all", "Everywhere"],
  ["desktop", "Computers and tablets only"],
  ["phone", "Phones only"],
] as const;

export const CORNER_CHOICES = [["square", "Square"], ["soft", "Soft"], ["round", "Very round"]] as const;
export const CORNER_REM: Record<string, number> = { square: 0, soft: 1, round: 2 };
export const BORDER_CHOICES = [["none", "None"], ["thin", "Thin line"], ["thick", "Thick line"]] as const;
export const BORDER_PX: Record<string, number> = { none: 0, thin: 1, thick: 3 };
export const SHADOW_CHOICES = [["none", "None"], ["soft", "Soft"], ["strong", "Strong"]] as const;
export const SHADOW_CSS: Record<string, string> = {
  soft: "0 6px 20px rgba(0, 0, 0, 0.10)",
  strong: "0 14px 40px rgba(0, 0, 0, 0.22)",
};

export const STYLE_DEFAULTS = { bg: "", textColor: "", padTop: "none", padBottom: "none", showOn: "all", corners: "square", border: "none", borderColor: "", shadow: "none" };
