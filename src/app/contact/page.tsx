import type { Metadata } from "next";
import Link from "next/link";
import { OFFICIAL_CONTACT } from "@/lib/checkout-config";

export const metadata: Metadata = {
  title: "Contact Us & Bangalore Kitchen",
  description: "Get in touch with Humming Drops and MedCity Smiles in Bangalore. Doorstep breakfast delivery support.",
};

const CHANNELS = [
  { label: "Call", value: OFFICIAL_CONTACT.phoneDisplay, href: `tel:${OFFICIAL_CONTACT.phoneTel}`, external: false },
  { label: "WhatsApp", value: OFFICIAL_CONTACT.phoneDisplay, href: "https://wa.me/918618902810", external: true },
  { label: "Email", value: OFFICIAL_CONTACT.email, href: `mailto:${OFFICIAL_CONTACT.email}`, external: false },
  { label: "Kitchen", value: OFFICIAL_CONTACT.kitchenLocation, href: "https://maps.google.com/?q=Berrybeats+Cafe+Bangalore", external: true },
];

export default function ContactPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 lg:py-24">
        <h1 className="font-display text-[clamp(2.5rem,5vw,4rem)] leading-[1.05] text-ink">Talk to us</h1>
        <p className="mt-4 max-w-lg text-lg leading-relaxed text-body">
          Questions about the menu, your delivery area or an allergy? WhatsApp is the quickest way to reach us.
        </p>

        <ul className="mt-10 border-t border-rule">
          {CHANNELS.map((channel) => (
            <li key={channel.label} className="border-b border-rule">
              <a
                href={channel.href}
                {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group grid gap-1 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 sm:grid-cols-[8rem_1fr] sm:items-baseline"
              >
                <span className="text-sm text-content-muted">{channel.label}</span>
                <span className="font-display text-2xl text-emerald-800 underline-offset-4 [overflow-wrap:anywhere] group-hover:underline">
                  {channel.value}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-sm text-content-muted">Breakfast is delivered before 7:30 AM, Monday to Saturday.</p>
        <Link href="/subscribe" className="btn-papaya mt-8">
          Start your subscription
        </Link>
      </div>
    </div>
  );
}
