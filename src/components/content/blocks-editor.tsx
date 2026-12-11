"use client";

import { BLOCK_TYPES, type BlockType, type ContentBlock } from "@/lib/content-validation";
import { ImageInput } from "@/components/content/image-input";
import { adminButton, adminCard, adminInput } from "@/components/admin/admin-ui";

const NAMES: Record<BlockType, string> = {
  heading: "Heading",
  text: "Text",
  image: "Picture",
  button: "Button",
  quote: "Quote",
  question: "Question",
};

/** Add, remove and reorder the blocks of a Page Builder page. */
export function BlocksEditor({ id, value, onChange }: { id: string; value: ContentBlock[]; onChange: (blocks: ContentBlock[]) => void }) {
  const update = (i: number, patch: Partial<ContentBlock>) => onChange(value.map((b, n) => (n === i ? { ...b, ...patch } : b)));
  const move = (i: number, by: -1 | 1) => {
    const next = [...value];
    [next[i], next[i + by]] = [next[i + by], next[i]];
    onChange(next);
  };

  return (
    <div id={id} tabIndex={-1} className="space-y-3">
      {value.map((block, i) => {
        const label = `${NAMES[block.type]} ${i + 1}`;
        return (
          <div key={i} className={`${adminCard} space-y-2 p-4`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-content-primary">{label}</p>
              <div className="flex gap-1">
                <button type="button" disabled={i === 0} onClick={() => move(i, -1)} className={adminButton("ghost", "sm")} aria-label={`Move ${label} up`}>
                  Up
                </button>
                <button type="button" disabled={i === value.length - 1} onClick={() => move(i, 1)} className={adminButton("ghost", "sm")} aria-label={`Move ${label} down`}>
                  Down
                </button>
                <button type="button" onClick={() => onChange(value.filter((_, n) => n !== i))} className={adminButton("danger", "sm")} aria-label={`Remove ${label}`}>
                  Remove
                </button>
              </div>
            </div>

            {block.type === "image" ? (
              <ImageInput id={`${id}-${i}`} value={block.url ?? ""} onChange={(url) => update(i, { url })} />
            ) : block.type === "text" || block.type === "quote" ? (
              <textarea aria-label={label} rows={4} maxLength={3000} value={block.text ?? ""} onChange={(e) => update(i, { text: e.target.value })} className={adminInput} />
            ) : (
              <input
                aria-label={block.type === "button" ? `${label} text` : label}
                placeholder={block.type === "button" ? "Button text" : block.type === "question" ? "Question" : "Heading"}
                maxLength={200}
                value={block.text ?? ""}
                onChange={(e) => update(i, { text: e.target.value })}
                className={adminInput}
              />
            )}
            {block.type === "button" && (
              <input aria-label={`${label} link`} placeholder="https://" value={block.url ?? ""} onChange={(e) => update(i, { url: e.target.value })} className={adminInput} />
            )}
            {block.type === "question" && (
              <textarea aria-label={`${label} answer`} placeholder="Answer" rows={3} maxLength={3000} value={block.extra ?? ""} onChange={(e) => update(i, { extra: e.target.value })} className={adminInput} />
            )}
          </div>
        );
      })}

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-content-secondary">Add:</span>
        {BLOCK_TYPES.map((type) => (
          <button key={type} type="button" disabled={value.length >= 30} onClick={() => onChange([...value, { type }])} className={adminButton("secondary", "sm")}>
            {NAMES[type]}
          </button>
        ))}
      </div>
    </div>
  );
}
