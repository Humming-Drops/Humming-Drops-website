"use client";

import Link from "next/link";
import { useSiteTheme } from "@/components/theme/site-theme";
import { SHARED_FOOTER_CONFIG } from "@/types/navigation";
import { PolicyLink } from "@/components/layout/policy-link";
import { CookieSettingsButton } from "@/components/layout/cookie-banner";

const linkClass =
  "inline-flex min-h-[44px] items-center rounded px-1 md:min-h-[32px] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";

/** One slim line: copyright, contact, policies. */
export function Footer() {
  const { phone, email } = SHARED_FOOTER_CONFIG;
  const { footerName } = useSiteTheme();

  return (
    <footer className="mt-auto bg-emerald-950 text-[13px] text-emerald-50">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-x-6 px-5 py-2 sm:px-8 md:flex-row md:justify-between">
        <p className="py-1">© {new Date().getFullYear()} {footerName}</p>
        <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-x-5">
          <a href={`tel:+91${phone}`} className={linkClass}>
            +91 {phone}
          </a>
          <a href={`mailto:${email}`} className={linkClass}>
            Email
          </a>
          <Link href="/contact" className={linkClass}>
            Contact
          </Link>
          <PolicyLink slug="terms" className={linkClass}>
            Terms
          </PolicyLink>
          <PolicyLink slug="refund" className={linkClass}>
            Refunds
          </PolicyLink>
          <PolicyLink slug="privacy" className={linkClass}>
            Privacy
          </PolicyLink>
          <Link href="/journal" className={linkClass}>
            Journal
          </Link>
          <PolicyLink slug="cookies" className={linkClass}>
            Cookies
          </PolicyLink>
          <CookieSettingsButton className={linkClass} />
        </nav>
      </div>
    </footer>
  );
}
