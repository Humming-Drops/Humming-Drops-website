import { BORDER_PX, CORNER_REM, SHADOW_CSS, SPACE_REM, colourCss } from "@/lib/block-style";

type Props = Record<string, unknown>;

/** Wraps a block with its colour, spacing and show/hide settings. Does nothing when none are set. */
export function Styled({ p, children }: { p: Props; children: React.ReactNode }) {
  const background = colourCss(p.bg);
  const color = colourCss(p.textColor);
  const top = SPACE_REM[String(p.padTop)] ?? 0;
  const bottom = SPACE_REM[String(p.padBottom)] ?? 0;
  const hide = p.showOn === "desktop" ? "max-md:hidden" : p.showOn === "phone" ? "md:hidden" : "";
  const radius = CORNER_REM[String(p.corners)] ?? 0;
  const borderWidth = BORDER_PX[String(p.border)] ?? 0;
  const shadow = SHADOW_CSS[String(p.shadow)];
  if (!background && !color && !top && !bottom && !hide && !radius && !borderWidth && !shadow) return <>{children}</>;
  return (
    <div
      className={`${hide} ${color ? "hd-coloured" : ""}`.trim()}
      style={{
        backgroundColor: background,
        color,
        paddingTop: top ? `${top}rem` : undefined,
        paddingBottom: bottom ? `${bottom}rem` : undefined,
        borderRadius: radius ? `${radius}rem` : undefined,
        border: borderWidth ? `${borderWidth}px solid ${colourCss(p.borderColor) ?? "currentColor"}` : undefined,
        boxShadow: shadow,
        overflow: radius ? "hidden" : undefined,
      }}
    >
      {children}
    </div>
  );
}
