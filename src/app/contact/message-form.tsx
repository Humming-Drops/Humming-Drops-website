"use client";

import { useState } from "react";
import { OFFICIAL_CONTACT } from "@/lib/checkout-config";

const TOPICS = ["Subscribing", "Delivery area", "Allergies or diet", "Pause my plan", "MedCity Smiles"];

const field =
  "w-full rounded-2xl border border-rule bg-white px-4 py-3 text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800";

/** Builds a WhatsApp message. Nothing is stored or sent by this site. */
export function MessageForm() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const send = (event: React.FormEvent) => {
    event.preventDefault();
    const intro = name.trim() ? `Hi, I'm ${name.trim()}.` : "Hi.";
    const text = `${intro} I have a question about: ${topic}.\n\n${message.trim()}`;
    window.open(OFFICIAL_CONTACT.whatsappUrl(text), "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={send} className="rounded-3xl bg-white p-6 sm:p-10">
      <h2 className="font-display text-3xl text-ink">Send us a message</h2>

      <fieldset className="mt-7">
        <legend className="mb-3 font-semibold text-ink">What is it about?</legend>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((item) => (
            <label key={item} className="cursor-pointer">
              <input
                type="radio"
                name="topic"
                value={item}
                checked={topic === item}
                onChange={() => setTopic(item)}
                className="peer sr-only"
              />
              <span className="inline-flex min-h-[44px] items-center rounded-full border border-rule px-4 text-ink peer-checked:border-emerald-800 peer-checked:bg-emerald-800 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-emerald-800 peer-focus-visible:ring-offset-2">
                {item}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label htmlFor="contact-name" className="mt-7 block font-semibold text-ink">
        Your name <span className="font-normal text-content-muted">(optional)</span>
      </label>
      <input id="contact-name" autoComplete="name" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} className={`${field} mt-2`} />

      <label htmlFor="contact-message" className="mt-5 block font-semibold text-ink">
        Your message
      </label>
      <textarea id="contact-message" required rows={4} maxLength={800} value={message} onChange={(e) => setMessage(e.target.value)} className={`${field} mt-2`} />

      <button type="submit" className="btn-papaya mt-7 w-full !min-h-[52px]">
        Continue on WhatsApp
      </button>
      <p className="mt-3 text-sm text-content-muted">
        WhatsApp opens with your message ready. Nothing is sent until you press send there.
      </p>
    </form>
  );
}
