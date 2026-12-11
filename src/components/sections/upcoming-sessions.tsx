"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Session {
  href: string;
  name: string;
  date: string;
  time: string;
  place: string;
}

/** Published Community Session pages. Renders nothing when there are none. */
export function UpcomingSessions() {
  const [sessions, setSessions] = useState<Session[]>([]);

  useEffect(() => {
    fetch("/api/content/live?kind=sessions")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => setSessions(json?.sessions ?? []))
      .catch(() => {});
  }, []);

  if (sessions.length === 0) return null;

  return (
    <section aria-labelledby="sessions-heading" className="pb-24 lg:pb-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <h2 id="sessions-heading" className="font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[0.98] text-ink">
          Coming up
        </h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {sessions.map((s) => (
            <li key={s.href}>
              <Link href={s.href} className="block h-full rounded-3xl bg-white p-8 hover:bg-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-800">
                <p className="font-semibold text-teal-800">{[s.date, s.time].filter(Boolean).join(", ")}</p>
                <h3 className="mt-2 font-display text-2xl text-ink">{s.name}</h3>
                <p className="mt-2 text-body">{s.place}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
