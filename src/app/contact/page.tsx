import type { Metadata } from "next";
import Image from "next/image";
import { OFFICIAL_CONTACT } from "@/lib/checkout-config";
import { FAQSection } from "@/components/home/faq-section";
import { MessageForm } from "./message-form";

// Picks up edited website text; saving in the admin also refreshes it at once.
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Contact Us & Bangalore Kitchen",
  description: "Message, call or email Humming Drops and MedCity Smiles in Bangalore.",
};

const CHANNELS = [
  { label: "Call or WhatsApp", value: OFFICIAL_CONTACT.phoneDisplay, href: `tel:${OFFICIAL_CONTACT.phoneTel}` },
  { label: "Email", value: OFFICIAL_CONTACT.email, href: `mailto:${OFFICIAL_CONTACT.email}` },
];

export default function ContactPage() {
  return (
    <>
      <section aria-labelledby="contact-heading" className="py-14 lg:py-20">
        <div className="mx-auto grid max-w-[80rem] gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <div className="lg:pt-6">
            <h1 id="contact-heading" className="font-display text-[clamp(3.25rem,7vw,6rem)] leading-[0.92] text-ink">
              Talk to us
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-body">
              Ask about the menu, your delivery area, an allergy or the MedCity Smiles community. WhatsApp is quickest.
            </p>
            <ul className="mt-12">
              {CHANNELS.map((channel) => (
                <li key={channel.label} className="border-t border-ink/20">
                  <a
                    href={channel.href}
                    className="group block py-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800"
                  >
                    <span className="text-content-muted">{channel.label}</span>
                    <span className="mt-1 block font-display text-[clamp(1.5rem,2.8vw,2.25rem)] text-ink underline-offset-8 [overflow-wrap:anywhere] group-hover:underline">
                      {channel.value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <MessageForm />
        </div>
      </section>

      <section aria-labelledby="kitchen-heading" className="px-3 pb-3 sm:px-4 sm:pb-4">
        <div className="grid overflow-hidden rounded-3xl bg-sage lg:grid-cols-2">
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
            <h2 id="kitchen-heading" className="font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[0.98] text-ink">
              Our kitchen
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-ink">
              Your breakfast is cooked each morning at Berrybeats Cafe in Bangalore, then delivered to your door.
            </p>
            <a
              href="https://maps.google.com/?q=Berrybeats+Cafe+Bangalore"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-papaya mt-8 self-start"
            >
              Open in Google Maps
            </a>
          </div>
          <div className="relative min-h-[320px]">
            <Image
              src="/images/stock/olive-oil.jpg"
              alt="Olive oil, olives, tomatoes and herbs on a kitchen table (illustration)"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <FAQSection />
    </>
  );
}
