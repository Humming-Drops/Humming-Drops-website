const STEPS = [
  { title: "Choose a plan", copy: "Register in a few minutes. We confirm your details on WhatsApp." },
  { title: "We cook at dawn", copy: "Your breakfast is made fresh at Berrybeats Cafe." },
  { title: "It reaches you by 7:30", copy: "Ready to eat, Monday to Saturday." },
] as const;

export function MorningJourney() {
  return (
    <section id="journey" aria-labelledby="journey-heading" className="bg-paper-deep py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)]">
        <h2 id="journey-heading" className="max-w-sm font-display text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.05] text-ink">
          From our kitchen to your door
        </h2>
        <ol className="border-t border-ink/15">
          {STEPS.map((step, i) => (
            <li key={step.title} className="settle grid grid-cols-[3rem_1fr] gap-4 border-b border-ink/15 py-7">
              <span aria-hidden="true" className="text-sm font-semibold tabular-nums text-papaya">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-ink">{step.title}</h3>
                <p className="mt-1 leading-relaxed text-body">{step.copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
