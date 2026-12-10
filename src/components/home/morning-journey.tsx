const STEPS = [
  { time: "Once", title: "Choose a plan", copy: "Register in a few minutes. We confirm your details with you." },
  { time: "Every morning", title: "We cook", copy: "Your breakfast is made fresh at Berrybeats Cafe." },
  { time: "By 7:30 AM", title: "It's at your door", copy: "Ready to eat, Monday to Saturday." },
] as const;

export function MorningJourney() {
  return (
    <section id="journey" aria-labelledby="journey-heading" className="border-b border-rule bg-paper-deep py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 id="journey-heading" className="font-display text-[clamp(1.9rem,3.6vw,2.75rem)] leading-tight text-ink">
          How it works
        </h2>
        <ol className="mt-10 grid md:grid-cols-3">
          {STEPS.map((step) => (
            <li key={step.title} className="relative border-l-2 border-emerald-800/25 pb-8 pl-6 last:pb-0 md:border-l-0 md:border-t-2 md:pb-0 md:pl-0 md:pr-10 md:pt-6">
              <span aria-hidden="true" className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-papaya md:-top-[7px] md:left-0" />
              <p className="text-sm font-semibold text-papaya">{step.time}</p>
              <h3 className="mt-1 font-display text-2xl text-ink">{step.title}</h3>
              <p className="mt-2 max-w-xs leading-relaxed text-body">{step.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
