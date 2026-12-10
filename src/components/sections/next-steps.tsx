const STEPS = [
  { title: "You register", copy: "Pick a plan and tell us your address and any allergies. Nothing is charged." },
  { title: "We get in touch", copy: "Our team messages you on WhatsApp to check we deliver to your pincode." },
  { title: "We agree a start date", copy: "Your subscription becomes active once it is confirmed with you." },
  { title: "Breakfast arrives", copy: "Delivered by 7:30 AM, Monday to Saturday. Manage it from your dashboard." },
];

export function NextSteps() {
  return (
    <section aria-labelledby="next-heading" className="bg-sage py-24 lg:py-28">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <h2 id="next-heading" className="max-w-2xl font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.98] text-ink">
          What happens after you register
        </h2>
        <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li key={step.title} className="settle border-t border-ink/20 pt-6">
              <span aria-hidden="true" className="font-display text-4xl text-emerald-800">{i + 1}</span>
              <h3 className="mt-3 font-display text-2xl text-ink">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-body">{step.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
