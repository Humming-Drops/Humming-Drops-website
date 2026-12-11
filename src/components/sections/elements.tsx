import Link from "next/link";
import { Pic, safeHref } from "@/components/builder/media";
import { OFFICIAL_CONTACT } from "@/lib/checkout-config";

/** Small building blocks for the page editor: buttons, dividers, columns, gallery, video, lists and tables. */
type Row = Record<string, string>;
const wrap = "mx-auto w-full max-w-3xl px-5 py-4 sm:px-8";
const wide = "mx-auto w-full max-w-[90rem] px-5 py-6 sm:px-8";
const justify = (align?: string) => (align === "center" ? "justify-center" : align === "right" ? "justify-end" : "justify-start");

export type ButtonStyle = "solid" | "green" | "outline" | "link";
const BUTTON_CLASS: Record<ButtonStyle, string> = {
  solid: "btn-papaya",
  green: "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-emerald-800 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-emerald-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2",
  outline: "btn-line",
  link: "text-link",
};

export function LinkButton({ label, link, style = "solid", size = "normal" }: { label?: string; link?: string; style?: string; size?: string }) {
  if (!label) return null;
  const href = safeHref(link);
  const external = /^https?:\/\//i.test(href);
  const cls = `${BUTTON_CLASS[(style as ButtonStyle) in BUTTON_CLASS ? (style as ButtonStyle) : "solid"]} ${size === "large" && style !== "link" ? "!min-h-[56px] !px-9 !text-base" : ""}`;
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {label}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {label}
    </Link>
  );
}

export const buttonRowDefaults = {
  align: "left",
  buttons: [
    { label: "Subscribe", link: "/subscribe", style: "solid" },
    { label: "See plans", link: "/plans", style: "outline" },
  ] as Row[],
};
export function ButtonRow(props: Partial<typeof buttonRowDefaults>) {
  const p = { ...buttonRowDefaults, ...props };
  return (
    <div className={wrap}>
      <div className={`flex flex-wrap gap-3 ${justify(p.align)}`}>
        {p.buttons.slice(0, 3).map((b, i) => (
          <LinkButton key={i} label={b.label} link={b.link} style={b.style} />
        ))}
      </div>
    </div>
  );
}

export const contactButtonsDefaults = {
  align: "left",
  whatsapp: "yes",
  call: "yes",
  email: "yes",
  message: "Hi, I would like to know more about Humming Drops.",
};
export function ContactButtons(props: Partial<typeof contactButtonsDefaults>) {
  const p = { ...contactButtonsDefaults, ...props };
  return (
    <div className={wrap}>
      <div className={`flex flex-wrap gap-3 ${justify(p.align)}`}>
        {p.whatsapp === "yes" && <LinkButton label="Message on WhatsApp" link={OFFICIAL_CONTACT.whatsappUrl(p.message)} style="solid" />}
        {p.call === "yes" && <LinkButton label={`Call ${OFFICIAL_CONTACT.phoneDisplay}`} link={`tel:${OFFICIAL_CONTACT.phoneTel}`} style="green" />}
        {p.email === "yes" && <LinkButton label="Send an email" link={`mailto:${OFFICIAL_CONTACT.email}`} style="outline" />}
      </div>
    </div>
  );
}

export const dividerDefaults = { width: "narrow" };
export function Divider(props: Partial<typeof dividerDefaults>) {
  const p = { ...dividerDefaults, ...props };
  return (
    <div className={p.width === "wide" ? wide : wrap}>
      <hr className="border-t border-ink/20" />
    </div>
  );
}

export const textColumnsDefaults = {
  heading: "",
  columns: [
    { title: "First column", copy: "Write something here." },
    { title: "Second column", copy: "Write something here." },
  ] as Row[],
};
export function TextColumns(props: Partial<typeof textColumnsDefaults>) {
  const p = { ...textColumnsDefaults, ...props };
  const cols = p.columns.slice(0, 3);
  return (
    <section className={wide}>
      {p.heading && <h2 className="mb-8 font-display text-3xl text-ink sm:text-4xl">{p.heading}</h2>}
      <div className={`grid gap-8 ${cols.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
        {cols.map((c, i) => (
          <div key={i}>
            <h3 className="font-display text-2xl text-ink">{c.title}</h3>
            <p className="mt-2 whitespace-pre-wrap leading-relaxed text-body">{c.copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export const galleryDefaults = {
  columns: "3",
  pictures: [
    { image: "/images/stock/hero-breakfast.jpg", imageAlt: "" },
    { image: "/images/stock/menu-oats.jpg", imageAlt: "" },
    { image: "/images/stock/menu-breakfast-bowl.jpg", imageAlt: "" },
  ] as Row[],
};
export function Gallery(props: Partial<typeof galleryDefaults>) {
  const p = { ...galleryDefaults, ...props };
  return (
    <section className={wide}>
      <ul className={`grid gap-4 ${p.columns === "2" ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
        {p.pictures.slice(0, 12).map((pic, i) => (
          <li key={i} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-paper-deep">
            <Pic src={pic.image} alt={pic.imageAlt} sizes="(max-width: 640px) 100vw, 33vw" />
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Only YouTube and Vimeo links are embedded. YouTube uses the no-cookie address. */
export function videoEmbedUrl(value: string | undefined): string | null {
  try {
    const url = new URL((value ?? "").trim());
    const host = url.hostname.replace(/^www\./, "");
    if (url.protocol !== "https:") return null;
    let id: string | null = null;
    if (host === "youtu.be") id = url.pathname.slice(1);
    else if (host === "youtube.com" || host === "m.youtube.com") id = url.pathname.startsWith("/embed/") ? url.pathname.slice(7) : url.searchParams.get("v");
    if (id && /^[\w-]{6,20}$/.test(id)) return `https://www.youtube-nocookie.com/embed/${id}`;
    if (host === "vimeo.com" && /^\/\d{5,12}$/.test(url.pathname)) return `https://player.vimeo.com/video${url.pathname}?dnt=1`;
  } catch {
    /* not a link */
  }
  return null;
}

export const videoDefaults = { url: "", title: "Video", caption: "" };
export function Video(props: Partial<typeof videoDefaults>) {
  const p = { ...videoDefaults, ...props };
  const src = videoEmbedUrl(p.url);
  return (
    <figure className="mx-auto w-full max-w-4xl px-5 py-4 sm:px-8">
      {src ? (
        <div className="aspect-video overflow-hidden rounded-3xl bg-ink">
          <iframe src={src} title={p.title || "Video"} loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" className="h-full w-full" />
        </div>
      ) : (
        <p className="rounded-3xl border border-dashed border-ink/30 p-8 text-center text-body">Paste a YouTube or Vimeo link in the settings to show a video here.</p>
      )}
      {p.caption && <figcaption className="mt-2 text-sm text-content-muted">{p.caption}</figcaption>}
    </figure>
  );
}

export const checklistDefaults = {
  heading: "What you get",
  items: [{ text: "First point" }, { text: "Second point" }, { text: "Third point" }] as Row[],
};
export function Checklist(props: Partial<typeof checklistDefaults>) {
  const p = { ...checklistDefaults, ...props };
  return (
    <section className={wrap}>
      {p.heading && <h2 className="font-display text-3xl text-ink">{p.heading}</h2>}
      <ul className="mt-4 space-y-3">
        {p.items.map((item, i) => (
          <li key={i} className="flex gap-3 text-lg leading-snug text-body">
            <span aria-hidden="true" className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-800 text-sm text-white">
              ✓
            </span>
            {item.text}
          </li>
        ))}
      </ul>
    </section>
  );
}

export const calloutDefaults = { tone: "green", title: "Good to know", text: "Write a short note here." };
export function Callout(props: Partial<typeof calloutDefaults>) {
  const p = { ...calloutDefaults, ...props };
  const tone = p.tone === "warm" ? "bg-papaya/10 border-papaya/40" : "bg-sage border-emerald-800/20";
  return (
    <aside className={wrap}>
      <div className={`rounded-3xl border p-6 ${tone}`}>
        {p.title && <p className="font-display text-xl text-ink">{p.title}</p>}
        <p className="mt-1 whitespace-pre-wrap leading-relaxed text-body">{p.text}</p>
      </div>
    </aside>
  );
}

export const numbersDefaults = {
  heading: "",
  items: [
    { value: "[Number]", label: "[What it counts]" },
    { value: "[Number]", label: "[What it counts]" },
    { value: "[Number]", label: "[What it counts]" },
  ] as Row[],
};
export function Numbers(props: Partial<typeof numbersDefaults>) {
  const p = { ...numbersDefaults, ...props };
  return (
    <section className={wide}>
      {p.heading && <h2 className="mb-8 font-display text-3xl text-ink sm:text-4xl">{p.heading}</h2>}
      <dl className="grid gap-8 sm:grid-cols-3">
        {p.items.slice(0, 4).map((n, i) => (
          <div key={i} className="border-t border-ink/20 pt-4">
            <dd className="font-display text-5xl text-emerald-800">{n.value}</dd>
            <dt className="mt-1 text-body">{n.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}

export const tableDefaults = {
  heading: "",
  headA: "Item",
  headB: "Details",
  headC: "",
  rows: [
    { a: "First row", b: "Details", c: "" },
    { a: "Second row", b: "Details", c: "" },
  ] as Row[],
};
export function Table(props: Partial<typeof tableDefaults>) {
  const p = { ...tableDefaults, ...props };
  const heads = [p.headA, p.headB, p.headC];
  const cols = heads.map((h, i) => h || p.rows.some((r) => r[["a", "b", "c"][i]])).map(Boolean);
  const keys = ["a", "b", "c"].filter((_, i) => cols[i]);
  return (
    <section className={wide}>
      {p.heading && <h2 className="mb-6 font-display text-3xl text-ink">{p.heading}</h2>}
      <div className="overflow-x-auto rounded-2xl border border-ink/15">
        <table className="w-full min-w-[32rem] border-collapse text-left">
          <thead className="bg-sage text-ink">
            <tr>
              {keys.map((k) => (
                <th key={k} scope="col" className="px-4 py-3 font-semibold">
                  {heads[["a", "b", "c"].indexOf(k)]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {p.rows.map((r, i) => (
              <tr key={i} className="border-t border-ink/10">
                {keys.map((k) => (
                  <td key={k} className="px-4 py-3 text-body">
                    {r[k]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
