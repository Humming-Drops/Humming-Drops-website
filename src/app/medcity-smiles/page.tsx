import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Heart,
  Activity,
  Smile,
  Droplets,
  HeartPulse,
  Stethoscope,
  Users,
  Sparkles,
  PhoneCall,
  Wind,
  Flower2,
  HeartHandshake,
} from "lucide-react";
import { CONFIRMED_VITALS_BENEFITS } from "@/types/health";

export const metadata: Metadata = {
  title: "MedCity Smiles | Mind & Community Wellness",
  description:
    "The mental wellness side of Humming Drops: mindfulness, meditation and emotional wellbeing, plus free monthly health checkups with MedCity Health Labs. Included with every plan.",
};

const WHY_MEDCITY = [
  {
    id: "mindfulness",
    icon: Wind,
    title: "Mindfulness",
    copy: "Simple, practical ways to slow down, notice how you feel and stay present through a busy day.",
  },
  {
    id: "meditation",
    icon: Flower2,
    title: "Meditation",
    copy: "Guided practices that help you build a calmer, steadier daily routine.",
  },
  {
    id: "emotional",
    icon: HeartHandshake,
    title: "Emotional Wellbeing",
    copy: "A safe, caring space to talk, reflect and look after your emotional health.",
  },
  {
    id: "doctors",
    icon: Users,
    title: "A Real Community of Experts",
    copy: "Access to a community of doctors and clinical nutritionists who monitor your vitals and advise on your wellness journey.",
  },
];

export default function MedCitySmilesPage() {
  return (
    <div className="w-full flex-1" data-theme="medcity">
      {/* SECTION 1: HERO */}
      <section
        id="medcity-hero"
        aria-label="MedCity Smiles Hero"
        className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-[#F8FAF9] to-white relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-6 text-center mx-auto">
            <div className="relative h-24 w-48 sm:h-28 sm:w-56 mx-auto">
              <Image
                src="/images/medcity-smiles-logo.png"
                alt="MedCity Smiles Community Official Logo"
                fill
                sizes="(max-width: 640px) 192px, 224px"
                className="object-contain"
                priority
              />
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-200/80 text-teal-800 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
              <span>In Collaboration with MedCity Health Labs</span>
            </div>

            <h1 className="font-display text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold text-teal-950 tracking-tight leading-[1.1]">
              Nourishing the Body.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#156C63] to-[#00A88F]">
                Uplifting the Mind.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-stone-600 max-w-2xl mx-auto leading-relaxed">
              MedCity Smiles is the mental wellness side of Humming Drops. It brings mindfulness, meditation and
              emotional wellbeing into your routine, alongside free preventive health checkups and a community of
              doctors and clinical nutritionists. It is included with every breakfast plan.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2 justify-center">
              <Link
                href="/subscribe"
                className="inline-flex items-center justify-center gap-2 px-6 min-h-[48px] rounded-full bg-teal-700 hover:bg-teal-800 text-white font-bold shadow-md transition-all active:scale-[0.98] w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
              >
                <span>Choose a Breakfast Plan</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href="#vitals"
                className="inline-flex items-center justify-center px-6 min-h-[48px] rounded-full border-2 border-teal-700/50 hover:border-teal-700 text-teal-900 bg-teal-50 hover:bg-teal-100 font-bold transition-all active:scale-[0.98] w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
              >
                See What&apos;s Included
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: WHY MEDCITY SMILES */}
      <section
        id="why-medcity"
        aria-label="Why MedCity Smiles"
        className="relative py-16 sm:py-20 lg:py-24 bg-mint border-y border-[#E3EFE5]"
      >
        <span id="pillars" className="pointer-events-none absolute top-0 left-0" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-200/80 text-teal-800 text-xs font-bold">
              <Activity className="w-3.5 h-3.5 text-teal-700" aria-hidden="true" />
              <span>Mental Wellness</span>
            </div>
            <h2 className="font-display text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold text-teal-950 tracking-tight leading-[1.15]">
              Care for Your Mind
            </h2>
            <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-2xl mx-auto">
              Real wellness is both physical and mental. MedCity Smiles focuses on four things.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-10 max-w-xl sm:max-w-none mx-auto">
            <div className="relative aspect-[16/10] rounded-3xl overflow-hidden bg-teal-900">
              <Image
                src="/images/stock/wellness-meditation.jpg"
                alt="A person meditating cross-legged on a mat outdoors (representative photo)"
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[16/10] rounded-3xl overflow-hidden bg-teal-900">
              <Image
                src="/images/stock/wellness-session.jpg"
                alt="Two people in a calm one-to-one wellbeing conversation (representative photo)"
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch max-w-xl sm:max-w-none mx-auto">
            {WHY_MEDCITY.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="p-6 sm:p-8 rounded-3xl bg-white border border-[#2BB3B1]/15 shadow-[0_8px_30px_rgba(30,43,36,0.06)] lg:hover:-translate-y-1 lg:hover:shadow-[0_16px_40px_rgba(30,43,36,0.12)] transition-all duration-300 flex flex-col space-y-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-11 h-11 rounded-full bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-700">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-bold text-teal-700">0{i + 1}</span>
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-teal-950">{item.title}</h3>
                  <p className="text-sm sm:text-base text-stone-600 leading-relaxed">{item.copy}</p>
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-sm text-stone-600 text-center max-w-2xl mx-auto">
            MedCity Smiles wellness activities and resources are not a substitute for professional mental healthcare.
            If you need medical or mental health support, please consult a qualified professional.
          </p>
        </div>
      </section>

      {/* SECTION 3: HEALTH MONITORING */}
      <section id="vitals" aria-label="Health Monitoring" className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-200/80 text-teal-800 text-xs font-bold">
              <Stethoscope className="w-3.5 h-3.5 text-teal-700" aria-hidden="true" />
              <span>Included Free</span>
            </div>
            <h2 className="font-display text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold text-teal-950 tracking-tight leading-[1.15]">
              Exclusive Monthly Health Monitoring
            </h2>
            <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-2xl mx-auto">
              Because caring for your mind starts with knowing your body. These vitals are monitored monthly for
              every Humming Drops subscriber.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch max-w-xl lg:max-w-none mx-auto">
            {CONFIRMED_VITALS_BENEFITS.map((v, i) => {
              const Icon = v.metricName.toLowerCase().includes("blood sugar")
                ? Droplets
                : v.metricName.toLowerCase().includes("cholesterol")
                  ? Heart
                  : HeartPulse;

              return (
                <div
                  key={i}
                  className="p-6 sm:p-8 rounded-3xl bg-white border border-[#2BB3B1]/15 shadow-[0_8px_30px_rgba(30,43,36,0.06)] lg:hover:-translate-y-1 lg:hover:shadow-[0_16px_40px_rgba(30,43,36,0.12)] transition-all duration-300 flex flex-col space-y-3"
                >
                  <div className="w-11 h-11 rounded-full bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-700 mb-2">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="text-xs font-bold uppercase text-teal-700 tracking-wider">
                    {v.frequency} Checkup
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-teal-950">{v.metricName}</h3>
                  <p className="text-sm sm:text-base text-stone-600 leading-relaxed">{v.purpose}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: COMMUNITY CTA */}
      <section
        id="community-cta"
        aria-label="Join the MedCity Smiles Community"
        className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-teal-700 via-teal-800 to-emerald-900 text-white"
      >
        <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 border border-white/30 text-xs font-bold">
            <Smile className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
            <span>Free With Every Plan</span>
          </div>
          <h2 className="font-display text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold tracking-tight leading-[1.15]">
            Join MedCity Smiles — Free With Your Subscription
          </h2>
          <p className="text-sm sm:text-base text-teal-50/90 max-w-2xl mx-auto leading-relaxed">
            Subscribe to a Humming Drops breakfast plan and your MedCity Smiles membership comes included: mindfulness,
            meditation and emotional wellbeing support, free monthly checkups and our community of doctors and
            nutritionists.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
            <Link
              href="/subscribe"
              className="inline-flex items-center justify-center gap-2 px-6 min-h-[48px] rounded-full bg-white text-teal-900 font-bold shadow-md hover:bg-teal-50 transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-teal-800"
            >
              <span>Subscribe Now</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href="tel:+918618902810"
              className="inline-flex items-center justify-center gap-2 px-6 min-h-[48px] rounded-full border-2 border-white/40 hover:border-white text-white font-bold transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-teal-800"
            >
              <PhoneCall className="w-4 h-4" aria-hidden="true" />
              <span>Call: 8618902810</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
