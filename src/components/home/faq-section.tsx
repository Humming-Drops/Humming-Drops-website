"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: "What is on the breakfast menu?",
    answer:
      "A rotating menu of freshly prepared breakfast bowls and oats meals, cooked with olive oil, natural ingredients and mild spices. Both the Standard and Premium plans get the same daily breakfast. Ingredients are listed for each dish as the final menu is published, and calorie values are shown only once verified.",
  },
  {
    question: "How does delivery work?",
    answer:
      "Your breakfast is prepared fresh each morning at Berrybeats Cafe, Bangalore, and delivered to your doorstep before 7:30 AM. We are closed on Sundays. Our team confirms your delivery address and schedule when you register.",
  },
  {
    question: "Can you cater to allergies or dietary preferences?",
    answer:
      "Tell us about any allergies or dietary preferences when you register, or call us on 8618902810, and our team will discuss what is possible for you.",
  },
  {
    question: "What is MedCity Smiles?",
    answer:
      "MedCity Smiles is the mental wellness side of Humming Drops, run with MedCity Health Labs. It focuses on mindfulness, meditation and emotional wellbeing, with a supportive community of members, doctors and clinical nutritionists. Membership is free with every plan.",
  },
  {
    question: "What is included in the free monthly health checkup?",
    answer:
      "Every subscriber gets a free monthly checkup with MedCity Health Labs covering blood sugar, cholesterol and blood pressure, so you can keep track of your health alongside better eating. Premium members also get discounts on selected MedCity Labs health packages.",
  },
  {
    question: "Who are the meals suitable for?",
    answer:
      "Anyone who wants a dependable, balanced breakfast: adults above 40, people managing lifestyle-related health concerns, busy professionals, students and fitness enthusiasts. Our meals support healthy habits but are not a medical treatment, so please keep following your doctor's advice.",
  },
  {
    question: "Can I pause my subscription?",
    answer:
      "Yes. Send a pause request in advance through our customer support channel (WhatsApp 8618902810) with the reason, such as travel or medical needs. Pauses must cover consecutive days (single days cannot be skipped) and are confirmed by our team before they take effect. See our Refund & Pause Policy for the full conditions.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "Meals are planned, procured and prepared based on active subscriptions, so confirmed subscription payments are non-refundable. If there is a verified quality issue, incorrect or missing delivery, or a service failure on our side, contact us and we will arrange a replacement, delivery adjustment or subscription credit. Details are in our Refund & Pause Policy.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="py-14 sm:py-16 lg:py-24 bg-canvas border-b border-[#E2ECE4] relative overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[20px] bg-white border border-[#E2ECE4] text-primary text-xs font-semibold shadow-2xs">
            <HelpCircle className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
            <span>Got Questions?</span>
          </div>

          <h2 className="font-display text-[1.75rem] sm:text-3xl lg:text-4xl font-extrabold text-ink tracking-tight leading-[1.18]">
            Frequently Asked Questions
          </h2>

          <p className="text-base sm:text-lg text-body font-sans leading-relaxed">
            Everything you need to know about our breakfast menu, delivery, MedCity Smiles and plans.
          </p>
        </div>

        {/* Accordion list */}
        <div className="space-y-3">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-[20px] bg-white border border-[#E2ECE4] overflow-hidden shadow-2xs transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[48px] py-4 sm:py-5 px-5 sm:px-6 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-ink hover:text-primary transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-inset"
                >
                  <span>{faq.question}</span>
                  <div
                    aria-hidden="true"
                    className={`w-7 h-7 rounded-full bg-mint flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 bg-primary text-white" : "text-body"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.25,
                        ease: "easeOut",
                      }}
                    >
                      <div className="px-5 sm:px-6 pb-5 pt-1 text-sm text-body leading-relaxed border-t border-[#E2ECE4]/60">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
