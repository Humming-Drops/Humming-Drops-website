import { SPACE_REM, colourCss } from "@/lib/block-style";

type Props = Record<string, unknown>;

/** Wraps a block with its colour, spacing and show/hide settings. Does nothing when none are set. */
export function Styled({ p, children }: { p: Props; children: React.ReactNode }) {
  const background = colourCss(p.bg);
  const color = colourCss(p.textColor);
  const top = SPACE_REM[String(p.padTop)] ?? 0;
  const bottom = SPACE_REM[String(p.padBottom)] ?? 0;
  const hide = p.showOn === "desktop" ? "max-md:hidden" : p.showOn === "phone" ? "md:hidden" : "";
  if (!background && !color && !top && !bottom && !hide) return <>{children}</>;
  return (
    <div
      className={`${hide} ${color ? "hd-coloured" : ""}`.trim()}
      style={{ backgroundColor: background, color, paddingTop: top ? `${top}rem` : undefined, paddingBottom: bottom ? `${bottom}rem` : undefined }}
    >
      {children}
    </div>
  );
}
