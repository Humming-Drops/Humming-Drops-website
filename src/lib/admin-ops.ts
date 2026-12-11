/**
 * Works out what staff need to do today. Pure functions so the date rules can be tested.
 * All dates are YYYY-MM-DD in Indian time.
 */
export interface OpsSubscription {
  id: string;
  reference: string;
  status: string;
  name: string;
  phone: string;
  planName: string;
  monthlyPriceINR: number;
  createdAt: string;
  pauseStart: string | null;
  pauseEnd: string | null;
  address: string;
  area: string;
  diet: string;
  deliveryNotes: string;
}

export const todayInIndia = (now = new Date()) => now.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

const isPausedOn = (s: OpsSubscription, day: string) =>
  s.status === "paused" && (!s.pauseStart || s.pauseStart <= day) && (!s.pauseEnd || s.pauseEnd >= day);

export function buildDailyOps(subscriptions: OpsSubscription[], today: string) {
  const isSunday = new Date(`${today}T00:00:00Z`).getUTCDay() === 0;

  const toConfirm = subscriptions
    .filter((s) => s.status === "pending_confirmation" || s.status === "registration_submitted")
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
    .map((s) => ({
      ...s,
      waitingDays: Math.max(0, Math.round((Date.parse(today) - Date.parse(todayInIndia(new Date(s.createdAt)))) / 86_400_000)),
    }));

  // A pause that has ended still reads "paused" until someone resumes it.
  const pauseEnded = subscriptions.filter((s) => s.status === "paused" && s.pauseEnd !== null && s.pauseEnd < today);

  const current = subscriptions.filter((s) => s.status === "confirmed_active" || s.status === "paused");
  const deliveries = isSunday
    ? []
    : current.filter((s) => !isPausedOn(s, today)).sort((a, b) => a.area.localeCompare(b.area) || a.name.localeCompare(b.name));
  const pausedToday = current.filter((s) => isPausedOn(s, today));
  const monthlyValueINR = current.reduce((sum, s) => sum + s.monthlyPriceINR, 0);

  return { isSunday, toConfirm, pauseEnded, deliveries, pausedToday, activeCount: current.length, monthlyValueINR };
}

/** CSV with formula injection neutralised: spreadsheet apps run cells that start with = + - @. */
export function toCsv(rows: string[][]): string {
  return rows
    .map((row) =>
      row
        .map((cell) => {
          const safe = /^[=+\-@\t\r]/.test(cell) ? `'${cell}` : cell;
          return `"${safe.replace(/"/g, '""')}"`;
        })
        .join(",")
    )
    .join("\r\n");
}
