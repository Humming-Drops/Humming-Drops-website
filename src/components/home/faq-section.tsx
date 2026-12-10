import { PolicyLink } from "@/components/layout/policy-link";

const FAQS = [
  {
    q: "When is breakfast delivered?",
    a: "Before 7:30 AM, Monday to Saturday. We are closed on Sundays. We confirm your address and schedule when you register.",
  },
  {
    q: "Can you handle allergies or preferences?",
    a: "Tell us when you register, or call 8618902810, and our team will discuss what is possible.",
  },
  {
    q: "What does the monthly checkup cover?",
    a: "Blood sugar, cholesterol and blood pressure, with MedCity Health Labs. Premium members also get discounts on selected health packages.",
  },
  {
    q: "Can I pause my subscription?",
    a: "Yes. Request it in advance on WhatsApp. Pauses cover consecutive days and need our confirmation.",
  },
  {
    q: "Do you offer refunds?",
    a: "Confirmed payments are non-refundable. For a verified quality or delivery problem on our side we arrange a replacement, adjustment or credit.",
  },
  {
    q: "Is this a medical treatment?",
    a: "No. Our meals support healthy eating habits. If you have a medical condition, keep following your doctor's advice.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="border-t border-rule bg-paper py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <h2 id="faq-heading" className="font-display text-[clamp(1.9rem,3.6vw,2.75rem)] leading-tight text-ink">
          Common questions
        </h2>
        <div className="mt-8 border-t border-rule">
          {FAQS.map((faq) => (
            <details key={faq.q} className="group border-b border-rule">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 [&::-webkit-details-marker]:hidden">
                {faq.q}
                <span aria-hidden="true" className="text-2xl font-normal leading-none text-papaya group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-2xl pb-5 leading-relaxed text-body">{faq.a}</p>
            </details>
          ))}
        </div>
        <PolicyLink slug="refund" className="text-link mt-4">
          Read the refund and pause policy
        </PolicyLink>
      </div>
    </section>
  );
}
