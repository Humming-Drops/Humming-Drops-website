import Link from "next/link";
import { OFFICIAL_CONTACT } from "@/lib/checkout-config";

export function ClosingCTA() {
  return (
    <section id="contact" aria-labelledby="closing-heading" className="bg-emerald-800 py-16 text-white lg:py-24">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <h2 id="closing-heading" className="font-display text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.08]">
          Healthy drops, healthier you
        </h2>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/subscribe" className="btn-papaya focus-visible:ring-white focus-visible:ring-offset-emerald-800">
            Start your subscription
          </Link>
          <a
            href="https://wa.me/918618902810"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/50 px-6 text-[15px] font-semibold transition-colors hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Chat on WhatsApp
          </a>
        </div>
        <p className="mt-6 text-sm text-emerald-100">
          Call{" "}
          <a href="tel:+918618902810" className="underline underline-offset-4">
            8618902810
          </a>{" "}
          or write to{" "}
          <a href={`mailto:${OFFICIAL_CONTACT.email}`} className="underline underline-offset-4">
            {OFFICIAL_CONTACT.email}
          </a>
        </p>
      </div>
    </section>
  );
}
