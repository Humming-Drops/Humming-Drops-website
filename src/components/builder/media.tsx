import Image from "next/image";

/** Links typed by staff: same-site paths, anchors, web, email and phone only. */
export function safeHref(href: string | undefined): string {
  const value = (href ?? "").trim();
  return /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/i.test(value) ? value : "#";
}

/** A full-bleed picture. Uploaded and external pictures skip the Next.js optimiser. */
export function Pic({ src, alt, sizes, className, priority }: { src: string; alt: string; sizes: string; className?: string; priority?: boolean }) {
  if (!/^(\/(?!\/)|https:\/\/)/.test(src ?? "")) return null;
  const direct = src.startsWith("https://") || src.startsWith("/api/");
  return <Image src={src} alt={alt ?? ""} fill sizes={sizes} priority={priority} unoptimized={direct} className={className ?? "object-cover"} />;
}
