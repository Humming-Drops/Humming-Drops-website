import Link from "next/link";
import Image from "next/image";
import { SHARED_FOOTER_CONFIG } from "@/types/navigation";

const LINKS = [
  { label: "Menu", href: "/#menu" },
  { label: "Plans", href: "/plans" },
  { label: "MedCity Smiles", href: "/medcity-smiles" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const LEGAL = [
  { label: "Terms", href: "/terms" },
  { label: "Refund policy", href: "/refund-policy" },
  { label: "Privacy", href: "/privacy" },
];

const linkClass =
  "inline-flex min-h-[44px] items-center rounded underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary";

export function Footer() {
  const { phone, whatsapp, email, location, partners } = SHARED_FOOTER_CONFIG;

  return (
    <footer className="mt-auto border-t border-rule bg-paper-deep text-body">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link href="/" aria-label="Humming Drops Home" className="relative block h-20 w-52 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary">
              <Image src="/images/humming-drops-logo.png" alt="Humming Drops" fill sizes="208px" className="object-contain object-left" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">{partners}</p>
          </div>

          <nav aria-label="Footer Navigation" className="grid grid-cols-2 content-start text-[15px]">
            {LINKS.map((link) => (
              <Link key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </Link>
            ))}
          </nav>

          <address className="flex flex-col items-start text-[15px] not-italic">
            <a href={`tel:+91${phone}`} className={linkClass}>
              +91 {phone}
            </a>
            <a href={`https://wa.me/91${whatsapp}`} target="_blank" rel="noopener noreferrer" className={linkClass}>
              WhatsApp us
            </a>
            <a href={`mailto:${email}`} className={linkClass}>
              {email}
            </a>
            <a href="https://maps.google.com/?q=Berrybeats+Cafe+Bangalore" target="_blank" rel="noopener noreferrer" className={linkClass}>
              {location}
            </a>
          </address>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-rule pt-4 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Humming Drops</p>
          <div className="flex gap-x-6">
            {LEGAL.map((link) => (
              <Link key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
