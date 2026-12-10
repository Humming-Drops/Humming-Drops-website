import Link from "next/link";
import { SHARED_FOOTER_CONFIG } from "@/types/navigation";
import { PolicyLink } from "@/components/layout/policy-link";

const linkClass =
  "inline-flex min-h-[44px] items-center rounded underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";

export function Footer() {
  const { phone, whatsapp, email, location } = SHARED_FOOTER_CONFIG;

  return (
    <footer className="mt-auto bg-emerald-950 text-sm text-emerald-50">
      <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
          <p className="font-display text-xl text-white">Healthy drops, healthier you</p>
          <div className="flex flex-wrap gap-x-6">
            <a href={`tel:+91${phone}`} className={linkClass}>
              +91 {phone}
            </a>
            <a href={`https://wa.me/91${whatsapp}`} target="_blank" rel="noopener noreferrer" className={linkClass}>
              WhatsApp
            </a>
            <a href={`mailto:${email}`} className={linkClass}>
              {email}
            </a>
          </div>
        </div>
        <div className="mt-3 flex flex-col gap-2 border-t border-white/15 pt-2 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {new Date().getFullYear()} Humming Drops, {location}
          </p>
          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6">
            <Link href="/about" className={linkClass}>
              About
            </Link>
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
          </nav>
        </div>
      </div>
    </footer>
  );
}
