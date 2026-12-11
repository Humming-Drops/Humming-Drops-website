import Link from "next/link";
import { Pic, safeHref } from "@/components/builder/media";
import { OFFICIAL_CONTACT } from "@/lib/checkout-config";
import { MessageForm } from "@/app/contact/message-form";

/* Sections of the About, MedCity Smiles and Contact pages. Defaults are the wording the pages launched with;
   the wellbeing content comes from the client brochure, pages 5 to 7. */

const h2 = "font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.98]";

export const beliefsDefaults = {
  heading: "We began with breakfast, then added care for your mind and a monthly health check.",
  items: [
    { title: "Nourishing the body", copy: "A breakfast cooked fresh each morning, so eating well is the easy choice." },
    { title: "Uplifting the mind", copy: "Mindfulness, meditation and emotional wellbeing through MedCity Smiles." },
    { title: "Building community", copy: "Members, doctors and clinical nutritionists looking out for each other." },
  ],
};

export function Beliefs(props: Partial<typeof beliefsDefaults>) {
  const p = { ...beliefsDefaults, ...props };
  return (
    <section className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 lg:py-32">
      <h2 className="max-w-4xl font-display text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.04] text-ink">{p.heading}</h2>
      <ul className="mt-16 grid gap-x-8 gap-y-10 md:grid-cols-3">
        {p.items.map((b, i) => (
          <li key={i} className="settle border-t border-ink/20 pt-6">
            <h3 className="font-display text-2xl text-ink">{b.title}</h3>
            <p className="mt-2 max-w-sm leading-relaxed text-body">{b.copy}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export const imageTextDefaults = {
  heading: "Our kitchen and partners",
  text: `Every breakfast is cooked at ${OFFICIAL_CONTACT.kitchenLocation}. Health checks and the MedCity Smiles community come from our partner, ${OFFICIAL_CONTACT.partners.medCityLabs}.`,
  image: "/images/stock/olive-oil.jpg",
  imageAlt: "A glass bottle of olive oil beside fresh olives",
  imageSide: "right" as "left" | "right",
  background: "sage" as "sage" | "white" | "none",
  buttonLabel: "Choose your plan",
  buttonLink: "/subscribe",
  secondLabel: "Talk to us",
  secondLink: "/contact",
};

const BACKGROUNDS = { sage: "bg-sage", white: "bg-white", none: "" };

export function ImageText(props: Partial<typeof imageTextDefaults>) {
  const p = { ...imageTextDefaults, ...props };
  return (
    <section className={BACKGROUNDS[p.background]}>
      <div className="mx-auto grid max-w-[90rem] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <div className={p.imageSide === "left" ? "lg:order-2" : ""}>
          <h2 className={`${h2} max-w-lg text-ink`}>{p.heading}</h2>
          <p className="mt-6 max-w-md whitespace-pre-wrap text-lg leading-relaxed text-body">{p.text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            {p.buttonLabel && (
              <Link href={safeHref(p.buttonLink)} className="btn-papaya !min-h-[52px] !px-8">
                {p.buttonLabel}
              </Link>
            )}
            {p.secondLabel && (
              <Link href={safeHref(p.secondLink)} className="btn-line !min-h-[52px] !px-8">
                {p.secondLabel}
              </Link>
            )}
          </div>
        </div>
        <div className="settle relative aspect-[5/4] w-full overflow-hidden rounded-3xl">
          <Pic src={p.image} alt={p.imageAlt} sizes="(max-width: 1024px) 100vw, 50vw" />
        </div>
      </div>
    </section>
  );
}

export const wellbeingHeroDefaults = {
  kicker: "MedCity Smiles, with MedCity Health Labs",
  title: "Feed your mind, too",
  text: "A supportive community for your mental wellbeing. Membership comes free with every Humming Drops plan.",
  image: "/images/stock/wellness-meditation.jpg",
  imageAlt: "A woman meditating cross-legged on a mat in a park (illustration)",
  buttonLabel: "Join with a plan",
  buttonLink: "/subscribe",
  secondLabel: "Ask about sessions",
  secondLink: OFFICIAL_CONTACT.whatsappUrl("Hi, I'd like to know about the next MedCity Smiles session."),
};

export function WellbeingHero(props: Partial<typeof wellbeingHeroDefaults>) {
  const p = { ...wellbeingHeroDefaults, ...props };
  return (
    <section className="p-3 sm:p-4">
      <div className="grid gap-3 sm:gap-4 lg:min-h-[min(calc(100svh-7rem),760px)] lg:grid-cols-2">
        <div className="flex flex-col justify-between gap-12 rounded-3xl bg-teal-900 p-8 text-white sm:p-12">
          <p className="text-teal-50">{p.kicker}</p>
          <div>
            <h1 className="max-w-[9ch] font-display text-[clamp(3.25rem,7vw,6.5rem)] leading-[0.92]">{p.title}</h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-teal-50">{p.text}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {p.buttonLabel && (
                <Link href={safeHref(p.buttonLink)} className="btn-lime">
                  {p.buttonLabel}
                </Link>
              )}
              {p.secondLabel && (
                <a
                  href={safeHref(p.secondLink)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/50 px-6 font-semibold hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {p.secondLabel}
                </a>
              )}
            </div>
          </div>
        </div>
        <div className="relative min-h-[380px] overflow-hidden rounded-3xl">
          <Pic src={p.image} alt={p.imageAlt} priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-[72%_50%]" />
        </div>
      </div>
    </section>
  );
}

export const cardsDefaults = {
  heading: "Why mental health matters to us",
  text: "Just as Humming Drops nourishes your body, MedCity Smiles gives you a space to laugh, share happiness and discover a positive outlook on life.",
  cards: [
    { title: "Expert-led seminars", copy: "Learn practical tools for emotional clarity from people who know the subject." },
    { title: "Engaging classes", copy: "Practise those skills with others until they become part of your week." },
    { title: "Joyful live sessions", copy: "Laugh, share how you are doing and find a more positive outlook together." },
  ],
};

export function CardRow(props: Partial<typeof cardsDefaults>) {
  const p = { ...cardsDefaults, ...props };
  return (
    <section id="why-medcity" className="py-24 lg:py-32">
      <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
        <h2 className={`${h2} text-ink`}>{p.heading}</h2>
        {p.text && (
          <p className="mx-auto mt-8 max-w-3xl font-display text-[clamp(1.375rem,2.4vw,2rem)] leading-snug text-teal-900">{p.text}</p>
        )}
      </div>
      <ul className="mx-auto mt-16 grid max-w-[90rem] gap-4 px-5 sm:px-8 md:grid-cols-3">
        {p.cards.map((g, i) => (
          <li key={i} className="settle rounded-3xl bg-mint p-8 sm:p-10">
            <h3 className="font-display text-3xl text-teal-900">{g.title}</h3>
            <p className="mt-3 leading-relaxed text-body">{g.copy}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export const numberedDefaults = {
  heading: "Talk to yourself kindly",
  items: [
    { text: "Challenge negative thoughts and replace them with realistic, kind ones." },
    { text: "Celebrate small achievements and progress." },
    { text: "Be patient and compassionate with yourself." },
  ],
  image: "/images/stock/wellness-session.jpg",
  imageAlt: "Two people talking over tea in a cafe (illustration)",
};

export function NumberedList(props: Partial<typeof numberedDefaults>) {
  const p = { ...numberedDefaults, ...props };
  return (
    <section id="pillars" className="bg-white py-24 lg:py-32">
      <div className="mx-auto grid max-w-[90rem] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div className="settle relative aspect-[4/3] overflow-hidden rounded-3xl">
          <Pic src={p.image} alt={p.imageAlt} sizes="(max-width: 1024px) 100vw, 50vw" />
        </div>
        <div>
          <h2 className={`${h2} text-ink`}>{p.heading}</h2>
          <ol className="mt-10">
            {p.items.map((item, i) => (
              <li key={i} className="flex gap-6 border-t border-ink/20 py-6">
                <span aria-hidden="true" className="font-display text-3xl text-teal-800">
                  {i + 1}
                </span>
                <p className="pt-1 text-lg leading-relaxed text-ink">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export const habitsDefaults = {
  heading: "Find your happy, healthy habits",
  items: [
    { title: "Move", copy: "Exercise, yoga and deep breathing." },
    { title: "Be present", copy: "Mindfulness and meditation." },
    { title: "Create", copy: "Art, music or writing, to express how you feel." },
    { title: "Join in", copy: "Community gatherings and live sharing sessions." },
  ],
};

export function BigList(props: Partial<typeof habitsDefaults>) {
  const p = { ...habitsDefaults, ...props };
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <h2 className={`${h2} max-w-3xl text-ink`}>{p.heading}</h2>
        <dl className="mt-14">
          {p.items.map((item, i) => (
            <div key={i} className="settle grid gap-2 border-t border-ink/20 py-8 md:grid-cols-2 md:items-baseline md:gap-10">
              <dt className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-none text-teal-900">{item.title}</dt>
              <dd className="text-lg leading-relaxed text-body">{item.copy}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export const bandDefaults = {
  heading: "Fuel your brain",
  text: "Eating a balanced diet supports brain health and is key to a stable mood. That is where your daily breakfast comes in.",
  buttonLabel: "See the menu",
  buttonLink: "/#menu",
};

export function Band(props: Partial<typeof bandDefaults>) {
  const p = { ...bandDefaults, ...props };
  return (
    <section className="px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="rounded-3xl bg-sage px-8 py-16 sm:px-12 lg:flex lg:items-end lg:justify-between lg:gap-16 lg:py-20">
        <h2 className={`${h2} text-ink`}>{p.heading}</h2>
        <div className="mt-6 max-w-lg lg:mt-0">
          <p className="text-lg leading-relaxed text-ink">{p.text}</p>
          {p.buttonLabel && (
            <Link href={safeHref(p.buttonLink)} className="btn-papaya mt-6">
              {p.buttonLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export const callToActionDefaults = {
  heading: "Small, positive choices, every day",
  text: "We want you to feel heard, valued, encouraged and connected. Doctors and clinical nutritionists are part of the community too.",
  buttonLabel: "Join with a plan",
  buttonLink: "/subscribe",
  note: "MedCity Smiles is not a substitute for professional mental healthcare. If you need medical or mental health support, please see a qualified professional.",
};

export function CallToAction(props: Partial<typeof callToActionDefaults>) {
  const p = { ...callToActionDefaults, ...props };
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <h2 className={`${h2} text-ink`}>{p.heading}</h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-body">{p.text}</p>
        {p.buttonLabel && (
          <Link href={safeHref(p.buttonLink)} className="btn-papaya mt-8 !min-h-[52px] !px-8">
            {p.buttonLabel}
          </Link>
        )}
        {p.note && <p className="mx-auto mt-10 max-w-xl text-sm text-content-muted">{p.note}</p>}
      </div>
    </section>
  );
}

export const contactDefaults = {
  heading: "Talk to us",
  text: "Ask about the menu, your delivery area, an allergy or the MedCity Smiles community. WhatsApp is quickest.",
};

export function ContactSection(props: Partial<typeof contactDefaults>) {
  const p = { ...contactDefaults, ...props };
  const channels = [
    { label: "Call or WhatsApp", value: OFFICIAL_CONTACT.phoneDisplay, href: `tel:${OFFICIAL_CONTACT.phoneTel}` },
    { label: "Email", value: OFFICIAL_CONTACT.email, href: `mailto:${OFFICIAL_CONTACT.email}` },
  ];
  return (
    <section className="py-14 lg:py-20">
      <div className="mx-auto grid max-w-[80rem] gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div className="lg:pt-6">
          <h1 className="font-display text-[clamp(3.25rem,7vw,6rem)] leading-[0.92] text-ink">{p.heading}</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-body">{p.text}</p>
          <ul className="mt-12">
            {channels.map((channel) => (
              <li key={channel.label} className="border-t border-ink/20">
                <a href={channel.href} className="group block py-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800">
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
  );
}

export const kitchenDefaults = {
  heading: "Our kitchen",
  text: "Your breakfast is cooked each morning at Berrybeats Cafe in Bangalore, then delivered to your door.",
  buttonLabel: "Open in Google Maps",
  buttonLink: "https://maps.google.com/?q=Berrybeats+Cafe+Bangalore",
  image: "/images/stock/olive-oil.jpg",
  imageAlt: "Olive oil, olives, tomatoes and herbs on a kitchen table (illustration)",
};

export function SplitPanel(props: Partial<typeof kitchenDefaults>) {
  const p = { ...kitchenDefaults, ...props };
  return (
    <section className="px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="grid overflow-hidden rounded-3xl bg-sage lg:grid-cols-2">
        <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
          <h2 className="font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[0.98] text-ink">{p.heading}</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink">{p.text}</p>
          {p.buttonLabel && (
            <a href={safeHref(p.buttonLink)} target="_blank" rel="noopener noreferrer" className="btn-papaya mt-8 self-start">
              {p.buttonLabel}
            </a>
          )}
        </div>
        <div className="relative min-h-[320px]">
          <Pic src={p.image} alt={p.imageAlt} sizes="(max-width: 1024px) 100vw, 50vw" />
        </div>
      </div>
    </section>
  );
}
