import { Render } from "@puckeditor/core/rsc";
import { isImageUrl, type ContentBlock } from "@/lib/content-validation";
import { builderConfig } from "@/components/builder/config";
import { layoutError, type Layout } from "@/lib/layout";

interface ContentRendererProps {
  templateSlug: string;
  data: Record<string, unknown>;
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/** Only http(s) links: the preview renders values that have not been validated yet. */
function safeUrl(value: unknown): string {
  const url = text(value);
  return /^https?:\/\//i.test(url) ? url : "";
}

const title = "font-display text-[clamp(1.75rem,3vw,3rem)] leading-[1.02] text-ink [overflow-wrap:anywhere]";
const para = "whitespace-pre-wrap text-lg leading-relaxed text-body [overflow-wrap:anywhere]";

function Button({ data }: { data: Record<string, unknown> }) {
  const href = safeUrl(data.ctaUrl);
  if (!href) return null;
  return (
    <a href={href} className="btn-papaya">
      {text(data.ctaLabel) || "Learn more"}
    </a>
  );
}

function Picture({ data }: { data: Record<string, unknown> }) {
  const src = text(data.imageUrl);
  if (!isImageUrl(src)) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={text(data.heading) || "Page image"} className="w-full rounded-3xl" />;
}

/**
 * Renders a published (or previewed) content page according to its template.
 * Unknown templates fall back to a field list so they never break rendering.
 */
export function ContentRenderer({ templateSlug, data }: ContentRendererProps) {
  switch (templateSlug) {
    case "announcement-banner":
      return (
        <div className="space-y-4 rounded-3xl bg-sage p-8 sm:p-10">
          <h1 className={title}>{text(data.headline)}</h1>
          <p className="whitespace-pre-wrap text-lg leading-relaxed text-ink">{text(data.body)}</p>
          <Button data={data} />
        </div>
      );

    case "simple-page":
      return (
        <article className="mx-auto w-full max-w-reading space-y-6">
          <h1 className={title}>{text(data.heading)}</h1>
          <Picture data={data} />
          <p className={para}>{text(data.body)}</p>
        </article>
      );

    case "article":
      return (
        <article className="mx-auto max-w-reading space-y-8">
          <header className="space-y-4">
            <h1 className={title}>{text(data.heading)}</h1>
            <p className="text-xl leading-relaxed text-body">{text(data.summary)}</p>
          </header>
          <Picture data={data} />
          {[1, 2].map((n) =>
            text(data[`section${n}Body`]) ? (
              <section key={n} className="space-y-3">
                {text(data[`section${n}Title`]) && (
                  <h2 className="font-display text-2xl text-ink">{text(data[`section${n}Title`])}</h2>
                )}
                <p className={para}>{text(data[`section${n}Body`])}</p>
              </section>
            ) : null
          )}
          {text(data.quote) && (
            <blockquote className="rounded-3xl bg-sage p-8 font-display text-2xl leading-snug text-ink">
              {text(data.quote)}
            </blockquote>
          )}
        </article>
      );

    case "offer": {
      const points = [data.point1, data.point2, data.point3].map(text).filter(Boolean);
      return (
        <div className="space-y-6 rounded-3xl bg-emerald-950 p-8 text-white sm:p-12">
          <h1 className="font-display text-[clamp(2rem,3.5vw,3.5rem)] leading-[0.98] [overflow-wrap:anywhere]">
            {text(data.headline)}
          </h1>
          <p className="whitespace-pre-wrap text-lg leading-relaxed text-emerald-50">{text(data.body)}</p>
          {points.length > 0 && (
            <ul>
              {points.map((point) => (
                <li key={point} className="border-t border-white/25 py-3 text-lg">
                  {point}
                </li>
              ))}
            </ul>
          )}
          {safeUrl(data.ctaUrl) && (
            <a href={safeUrl(data.ctaUrl)} className="btn-lime">
              {text(data.ctaLabel) || "Learn more"}
            </a>
          )}
          {text(data.validity) && <p className="text-sm text-emerald-100">Valid until {text(data.validity)}</p>}
        </div>
      );
    }

    case "event":
      return (
        <article className="mx-auto w-full max-w-reading space-y-6">
          <h1 className={title}>{text(data.heading)}</h1>
          <dl className="rounded-3xl bg-sage px-8 py-4">
            {[
              ["Date", data.date],
              ["Time", data.time],
              ["Place", data.place],
              ["Led by", data.host],
            ].map(([label, value]) =>
              text(value) ? (
                <div key={String(label)} className="flex justify-between gap-6 border-b border-ink/15 py-3 last:border-0">
                  <dt className="text-body">{String(label)}</dt>
                  <dd className="text-right font-semibold text-ink">{text(value)}</dd>
                </div>
              ) : null
            )}
          </dl>
          <p className={para}>{text(data.body)}</p>
          <Button data={data} />
        </article>
      );

    case "weekly-menu":
      return (
        <article className="mx-auto w-full max-w-reading space-y-6">
          <h1 className={title}>{text(data.heading)}</h1>
          {text(data.intro) && <p className={para}>{text(data.intro)}</p>}
          <dl>
            {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map((day) => (
              <div key={day} className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-ink/20 py-4">
                <dt className="font-display text-xl text-emerald-800">{day}</dt>
                <dd className="text-lg text-ink">{text(data[day.toLowerCase()])}</dd>
              </div>
            ))}
          </dl>
        </article>
      );

    case "faq":
      return (
        <article className="mx-auto w-full max-w-reading space-y-6">
          <h1 className={title}>{text(data.heading)}</h1>
          {text(data.intro) && <p className={para}>{text(data.intro)}</p>}
          <div>
            {[1, 2, 3, 4, 5].map((n) =>
              text(data[`question${n}`]) ? (
                <details key={n} open={n === 1} className="border-t border-ink/20">
                  <summary className="cursor-pointer py-4 text-lg font-semibold text-ink">
                    {text(data[`question${n}`])}
                  </summary>
                  <p className="whitespace-pre-wrap pb-5 leading-relaxed text-body">{text(data[`answer${n}`])}</p>
                </details>
              ) : null
            )}
          </div>
        </article>
      );

    case "delivery-notice":
      return (
        <article className="mx-auto max-w-reading space-y-6 rounded-3xl border-2 border-amber-300 bg-amber-50 p-8">
          <h1 className={title}>{text(data.heading)}</h1>
          <p className="font-semibold text-ink">
            {[text(data.dates), text(data.areas)].filter(Boolean).join(", ")}
          </p>
          <p className="whitespace-pre-wrap text-lg leading-relaxed text-ink">{text(data.body)}</p>
          {text(data.action) && (
            <div className="rounded-2xl bg-white p-5">
              <h2 className="font-semibold text-ink">What to do</h2>
              <p className="mt-1 whitespace-pre-wrap text-body">{text(data.action)}</p>
            </div>
          )}
        </article>
      );

    case "visual-page": {
      if (layoutError(data.layout)) return null;
      const facts =
        data.kind === "event"
          ? [["Date", text(data.date)], ["Time", text(data.time)], ["Place", text(data.place)]].filter(([, value]) => value)
          : [];
      return (
        <>
          <Render config={builderConfig} data={data.layout as Layout} />
          {facts.length > 0 && (
            <dl className="mx-auto mt-6 w-full max-w-reading space-y-1 px-5 text-content-primary">
              {facts.map(([label, value]) => (
                <div key={label} className="flex gap-2">
                  <dt className="font-semibold">{label}:</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </>
      );
    }

    case "page-builder": {
      const blocks = Array.isArray(data.blocks) ? (data.blocks as ContentBlock[]) : [];
      return (
        <article className="mx-auto w-full max-w-reading space-y-6">
          <h1 className={title}>{text(data.heading)}</h1>
          {blocks.map((block, i) => {
            const value = text(block.text);
            const url = text(block.url);
            switch (block.type) {
              case "heading":
                return <h2 key={i} className="font-display text-2xl text-ink">{value}</h2>;
              case "text":
                return <p key={i} className={para}>{value}</p>;
              case "image":
                // eslint-disable-next-line @next/next/no-img-element
                return isImageUrl(url) ? <img key={i} src={url} alt={value} className="w-full rounded-3xl" /> : null;
              case "button":
                return safeUrl(url) && value ? (
                  <p key={i}><a href={safeUrl(url)} className="btn-papaya">{value}</a></p>
                ) : null;
              case "quote":
                return <blockquote key={i} className="rounded-3xl bg-sage p-8 font-display text-2xl leading-snug text-ink">{value}</blockquote>;
              case "question":
                return value ? (
                  <details key={i} className="border-t border-ink/20">
                    <summary className="cursor-pointer py-4 text-lg font-semibold text-ink">{value}</summary>
                    <p className="whitespace-pre-wrap pb-5 leading-relaxed text-body">{text(block.extra)}</p>
                  </details>
                ) : null;
              default:
                return null;
            }
          })}
        </article>
      );
    }

    default:
      return (
        <dl className="space-y-3">
          {Object.entries(data).map(([key, value]) => (
            <div key={key}>
              <dt className="text-sm font-semibold text-content-secondary">{key}</dt>
              <dd className="whitespace-pre-wrap text-sm text-content-primary">{String(value)}</dd>
            </div>
          ))}
        </dl>
      );
  }
}
