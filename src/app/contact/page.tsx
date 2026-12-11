import type { Metadata } from "next";
import Link from "next/link";
import { OFFICIAL_CONTACT } from "@/lib/checkout-config";
import { NextSteps } from "@/components/sections/next-steps";
import { FAQSection } from "@/components/home/faq-section";

export const metadata: Metadata = {
  title: "Contact Us & Bangalore Kitchen",
  description: "Get in touch with Humming Drops and MedCity Smiles in Bangalore. Doorstep breakfast delivery support.",
};

const CHANNELS = [
  { label: "WhatsApp", value: OFFICIAL_CONTACT.phoneDisplay, href: "https://wa.me/918618902810", external: true },
  { label: "Call", value: OFFICIAL_CONTACT.phoneDisplay, href: `tel:${OFFICIAL_CONTACT.phoneTel}`, external: false },
  { label: "Email", value: OFFICIAL_CONTACT.email, href: `mailto:${OFFICIAL_CONTACT.email}`, external: false },
  { label: "Kitchen", value: OFFICIAL_CONTACT.kitchenLocation, href: "https://maps.google.com/?q=Berrybeats+Cafe+Bangalore", external: true },
];

export default function ContactPage() {
  return (
    <>
    <div className="grid gap-3 p-3 sm:gap-4 sm:p-4 lg:grid-cols-2">
      <div className="flex flex-col justify-between gap-10 rounded-3xl bg-sage p-8 sm:p-12 lg:min-h-[calc(100svh-10rem)]">
        <h1 className="max-w-[8ch] font-display text-[clamp(3.25rem,8vw,7rem)] leading-[0.92] text-ink">Say hello</h1>
        <div>
          <p className="max-w-sm text-lg leading-relaxed text-ink">
            Questions about the menu, your delivery area or an allergy? WhatsApp is quickest.
          </p>
          <Link href="/subscribe" className="btn-papaya mt-6 !min-h-[52px] !px-8">
            Start your subscription
          </Link>
        </div>
      </div>

      <ul className="flex flex-col justify-center rounded-3xl bg-white px-8 py-6 sm:px-12">
        {CHANNELS.map((channel) => (
          <li key={channel.label} className="border-b border-rule last:border-b-0">
            <a
              href={channel.href}
              {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group block py-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800"
            >
              <span className="text-content-muted">{channel.label}</span>
              <span className="mt-1 block font-display text-[clamp(1.5rem,3vw,2.5rem)] text-ink underline-offset-8 [overflow-wrap:anywhere] group-hover:underline">
                {channel.value}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
    <NextSteps />
    <FAQSection />
    </>
  );
}
