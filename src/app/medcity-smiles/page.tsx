import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Vitals } from "@/components/sections/vitals";
import { UpcomingSessions } from "@/components/sections/upcoming-sessions";
import { OFFICIAL_CONTACT } from "@/lib/checkout-config";

export const metadata: Metadata = {
  title: "MedCity Smiles | Mind & Community Wellness",
  description:
    "The mental wellness community of Humming Drops: expert-led seminars, classes and live sessions, plus free monthly health checkups with MedCity Health Labs. Included with every plan.",
};

/* All wellbeing content below comes from the client brochure, pages 5 to 7. */
const GATHERINGS = [
  { title: "Expert-led seminars", copy: "Learn practical tools for emotional clarity from people who know the subject." },
  { title: "Engaging classes", copy: "Practise those skills with others until they become part of your week." },
  { title: "Joyful live sessions", copy: "Laugh, share how you are doing and find a more positive outlook together." },
];

const SELF_TALK = [
  "Challenge negative thoughts and replace them with realistic, kind ones.",
  "Celebrate small achievements and progress.",
  "Be patient and compassionate with yourself.",
];

const HABITS = [
  { title: "Move", copy: "Exercise, yoga and deep breathing." },
  { title: "Be present", copy: "Mindfulness and meditation." },
  { title: "Create", copy: "Art, music or writing, to express how you feel." },
  { title: "Join in", copy: "Community gatherings and live sharing sessions." },
];

const h2 = "font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.98]";

export default function MedCitySmilesPage() {
  const askUrl = OFFICIAL_CONTACT.whatsappUrl("Hi, I'd like to know about the next MedCity Smiles session.");

  return (
    <div className="w-full flex-1" data-theme="medcity">
      <section aria-labelledby="mcs-heading" className="p-3 sm:p-4">
        <div className="grid gap-3 sm:gap-4 lg:min-h-[min(calc(100svh-7rem),760px)] lg:grid-cols-2">
          <div className="flex flex-col justify-between gap-12 rounded-3xl bg-teal-900 p-8 text-white sm:p-12">
            <p className="text-teal-50">MedCity Smiles, with MedCity Health Labs</p>
            <div>
              <h1 id="mcs-heading" className="max-w-[9ch] font-display text-[clamp(3.25rem,7vw,6.5rem)] leading-[0.92]">
                Feed your mind, too
              </h1>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-teal-50">
                A supportive community for your mental wellbeing. Membership comes free with every Humming Drops plan.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/subscribe" className="btn-lime">
                  Join with a plan
                </Link>
                <a
                  href={askUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/50 px-6 font-semibold hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Ask about sessions
                </a>
              </div>
            </div>
          </div>
          <div className="relative min-h-[380px] overflow-hidden rounded-3xl">
            <Image
              src="/images/stock/wellness-meditation.jpg"
              alt="A woman meditating cross-legged on a mat in a park (illustration)"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-[72%_50%]"
            />
          </div>
        </div>
      </section>

      <section id="why-medcity" aria-labelledby="why-heading" className="py-24 lg:py-32">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
          <h2 id="why-heading" className={`${h2} text-ink`}>
            Why mental health matters to us
          </h2>
          <p className="mx-auto mt-8 max-w-3xl font-display text-[clamp(1.375rem,2.4vw,2rem)] leading-snug text-teal-900">
            Just as Humming Drops nourishes your body, MedCity Smiles gives you a space to laugh, share happiness and
            discover a positive outlook on life.
          </p>
        </div>
        <ul className="mx-auto mt-16 grid max-w-[90rem] gap-4 px-5 sm:px-8 md:grid-cols-3">
          {GATHERINGS.map((g) => (
            <li key={g.title} className="settle rounded-3xl bg-mint p-8 sm:p-10">
              <h3 className="font-display text-3xl text-teal-900">{g.title}</h3>
              <p className="mt-3 leading-relaxed text-body">{g.copy}</p>
            </li>
          ))}
        </ul>
      </section>

      <UpcomingSessions />

      <section id="pillars" aria-labelledby="talk-heading" className="bg-white py-24 lg:py-32">
        <div className="mx-auto grid max-w-[90rem] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <div className="settle relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image
              src="/images/stock/wellness-session.jpg"
              alt="Two people talking over tea in a cafe (illustration)"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 id="talk-heading" className={`${h2} text-ink`}>
              Talk to yourself kindly
            </h2>
            <ol className="mt-10">
              {SELF_TALK.map((line, i) => (
                <li key={line} className="flex gap-6 border-t border-ink/20 py-6">
                  <span aria-hidden="true" className="font-display text-3xl text-teal-800">
                    {i + 1}
                  </span>
                  <p className="pt-1 text-lg leading-relaxed text-ink">{line}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="habits-heading" className="py-24 lg:py-32">
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
          <h2 id="habits-heading" className={`${h2} max-w-3xl text-ink`}>
            Find your happy, healthy habits
          </h2>
          <dl className="mt-14">
            {HABITS.map((habit) => (
              <div
                key={habit.title}
                className="settle grid gap-2 border-t border-ink/20 py-8 md:grid-cols-2 md:items-baseline md:gap-10"
              >
                <dt className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-none text-teal-900">{habit.title}</dt>
                <dd className="text-lg leading-relaxed text-body">{habit.copy}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="brain-heading" className="px-3 pb-3 sm:px-4 sm:pb-4">
        <div className="rounded-3xl bg-sage px-8 py-16 sm:px-12 lg:flex lg:items-end lg:justify-between lg:gap-16 lg:py-20">
          <h2 id="brain-heading" className={`${h2} text-ink`}>
            Fuel your brain
          </h2>
          <div className="mt-6 max-w-lg lg:mt-0">
            <p className="text-lg leading-relaxed text-ink">
              Eating a balanced diet supports brain health and is key to a stable mood. That is where your daily
              breakfast comes in.
            </p>
            <Link href="/#menu" className="btn-papaya mt-6">
              See the menu
            </Link>
          </div>
        </div>
      </section>

      <Vitals cta={false} />

      <section aria-labelledby="join-heading" className="py-24 lg:py-32">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <h2 id="join-heading" className={`${h2} text-ink`}>
            Small, positive choices, every day
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-body">
            We want you to feel heard, valued, encouraged and connected. Doctors and clinical nutritionists are part of
            the community too.
          </p>
          <Link href="/subscribe" className="btn-papaya mt-8 !min-h-[52px] !px-8">
            Join with a plan
          </Link>
          <p className="mx-auto mt-10 max-w-xl text-sm text-content-muted">
            MedCity Smiles is not a substitute for professional mental healthcare. If you need medical or mental health
            support, please see a qualified professional.
          </p>
        </div>
      </section>
    </div>
  );
}
