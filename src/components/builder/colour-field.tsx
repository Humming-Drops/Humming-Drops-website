"use client";

import { COLOUR_CHOICES, colourCss, isHex } from "@/lib/block-style";

/** Pick a brand colour, or any colour. Empty means "leave as designed". */
export function ColourInput({ label, value, onChange, id }: { label: string; value: string; onChange: (v: string) => void; id: string }) {
  const current = typeof value === "string" ? value : "";
  return (
    <div>
      <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>{label}</p>
      <div role="group" aria-label={label} style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
        <button
          type="button"
          onClick={() => onChange("")}
          aria-pressed={current === ""}
          style={{ height: 32, padding: "0 10px", borderRadius: 16, border: current === "" ? "2px solid #144518" : "1px solid #bbb", background: "#fff", fontSize: 12 }}
        >
          As designed
        </button>
        {COLOUR_CHOICES.map((c) => (
          <button
            key={c.value}
            type="button"
            title={c.label}
            aria-label={c.label}
            aria-pressed={current === c.value}
            onClick={() => onChange(c.value)}
            style={{
              width: 32,
              height: 32,
              borderRadius: 16,
              background: colourCss(c.value),
              border: current === c.value ? "3px solid #1e90ff" : "1px solid #999",
            }}
          />
        ))}
        <label style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12 }}>
          Any colour
          <input
            id={id}
            type="color"
            value={isHex(current) ? current : "#144518"}
            onChange={(e) => onChange(e.target.value)}
            style={{ width: 36, height: 32, padding: 0, border: current && isHex(current) ? "3px solid #1e90ff" : "1px solid #999", borderRadius: 8 }}
          />
        </label>
      </div>
    </div>
  );
}
