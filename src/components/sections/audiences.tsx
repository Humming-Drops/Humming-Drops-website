/** Audiences requested by the client. No treatment or cure claims. */
const AUDIENCES = [
  { title: "Adults above 40", copy: "Balanced, carefully planned breakfasts, plus a free monthly check of blood sugar, cholesterol and blood pressure." },
  { title: "Lifestyle health concerns", copy: "Meals cooked with olive oil, natural ingredients and mild spices, with doctors and clinical nutritionists to talk to." },
  { title: "Preventive health", copy: "A steady daily routine of good food, with regular health checks to see how you are doing." },
  { title: "Busy professionals", copy: "A ready breakfast at your door, so a rushed morning never means skipping the first meal of the day." },
  { title: "Students and fitness", copy: "Wholesome bowls and oats meals that fit a consistent routine for study, training and recovery." },
];

export function Audiences() {
  return (
    <section id="who-its-for" aria-labelledby="who-heading" className="py-24 lg:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 id="who-heading" className="font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.98] text-ink">
            Who we cook for
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-body">
            Different lives, the same goal: better everyday eating. Our meals help you build habits that last.
          </p>
        </div>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AUDIENCES.map((a) => (
            <li key={a.title} className="settle rounded-3xl bg-white p-8">
              <h3 className="font-display text-2xl text-ink">{a.title}</h3>
              <p className="mt-3 leading-relaxed text-body">{a.copy}</p>
            </li>
          ))}
          <li className="settle rounded-3xl bg-emerald-800 p-8 text-white">
            <h3 className="font-display text-2xl">A note on health</h3>
            <p className="mt-3 leading-relaxed text-emerald-50">
              Our meals support healthy eating habits. They are not a medical treatment, so please keep following your
              doctor&apos;s advice.
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
