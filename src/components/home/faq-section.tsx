import { PolicyLink } from "@/components/layout/policy-link";
import { getSiteText } from "@/lib/site-text-storage";


export async function FAQSection() {
  const { faqs } = await getSiteText();

  return (
    <section id="faq" aria-labelledby="faq-heading" className="border-t border-rule py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)]">
        <div>
          <h2 id="faq-heading" className="font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.98] text-ink">
            Good to know
          </h2>
          <PolicyLink slug="refund" className="text-link mt-4">
            Refund and pause policy
          </PolicyLink>
        </div>
        <div className="border-t border-rule">
          {faqs.map((faq) => (
            <details key={faq.q} className="group border-b border-rule">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 [&::-webkit-details-marker]:hidden">
                {faq.q}
                <span aria-hidden="true" className="text-2xl font-normal leading-none text-papaya group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-2xl pb-5 leading-relaxed text-body">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
