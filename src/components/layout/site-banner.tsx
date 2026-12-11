"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/** The newest published announcement or delivery notice, shown above the navigation. */
export function SiteBanner() {
  const pathname = usePathname();
  const [banner, setBanner] = useState<{ text: string; href: string } | null>(null);

  useEffect(() => {
    fetch("/api/content/live?kind=banner")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => setBanner(json?.banner ?? null))
      .catch(() => {});
  }, [pathname]);

  if (!banner || pathname === banner.href) return null;

  return (
    <aside aria-label="Announcement" className="bg-lime px-5 py-2.5 text-center text-sm text-ink">
      <Link href={banner.href} className="font-semibold underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink">
        {banner.text}
      </Link>
    </aside>
  );
}
