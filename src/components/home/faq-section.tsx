import { PolicyLink } from "@/components/layout/policy-link";

const FAQS = [
  {
    q: "What is on the breakfast menu?",
    a: "A rotating menu of freshly prepared breakfast bowls and oats meals, cooked with olive oil, natural ingredients and mild spices. Both plans get the same daily breakfast. Ingredients are listed for each dish as the final menu is published, and calorie values are shown only once verified.",
  },
  {
    q: "How does delivery work?",
    a: "Your breakfast is prepared fresh each morning at Berrybeats Cafe, Bangalore, and delivered to your doorstep before 7:30 AM. We are closed on Sundays. Our team confirms your delivery address and schedule when you register.",
  },
  {
    q: "Can you cater to allergies or dietary preferences?",
    a: "Tell us about any allergies or dietary preferences when you register, or call us on 8618902810, and our team will discuss what is possible for you.",
  },
  {
    q: "What is MedCity Smiles?",
    a: "MedCity Smiles is the mental wellness side of Humming Drops, run with MedCity Health Labs. It focuses on mindfulness, meditation and emotional wellbeing, with a supportive community of members, doctors and clinical nutritionists. Membership is free with every plan.",
  },
  {
    q: "What is included in the free monthly health checkup?",
    a: "Blood sugar, cholesterol and blood pressure, with MedCity Health Labs, so you can keep track of your health alongside better eating. Premium members also get discounts on selected MedCity Labs health packages.",
  },
  {
    q: "Who are the meals suitable for?",
    a: "Anyone who wants a dependable, balanced breakfast: adults above 40, people managing lifestyle-related health concerns, busy professionals, students and fitness enthusiasts. Our meals support healthy habits but are not a medical treatment.",
  },
  {
    q: "Can I pause my subscription?",
    a: "Yes. Send a pause request in advance on WhatsApp with the reason, such as travel or medical needs. Pauses must cover consecutive days and are confirmed by our team before they take effect.",
  },
  {
    q: "Do you offer refunds?",
    a: "Meals are planned and prepared based on active subscriptions, so confirmed payments are non-refundable. For a verified quality issue, a missing delivery or a failure on our side, we arrange a replacement, adjustment or credit.",
  },
];

export function FAQSection() {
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
      </div>
    </section>
  );
}
