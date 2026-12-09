"use client";

import { useSyncExternalStore } from "react";

/** Ticks once a second; returns null during server rendering so the HTML stays static. */
function subscribe(cb: () => void) {
  const id = setInterval(cb, 1000);
  return () => clearInterval(id);
}
const getSnapshot = () => Math.floor(Date.now() / 1000);
const getServerSnapshot = () => null;

/** Current wall-clock time in London as a Date whose UTC fields hold London's local values. */
function londonNow(epochSec: number) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/London",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(new Date(epochSec * 1000))
      .map((p) => [p.type, p.value]),
  );
  return new Date(Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute, +parts.second));
}

/** Countdown to the next Friday Khutba (London time). */
export function JummahCountdown({ khutba }: { khutba: string }) {
  const now = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [h, m] = khutba.split(":").map(Number);
  // "12:15" is written in 12-hour style on the site; Jummah is always after midday.
  const hour = h < 11 ? h + 12 : h;

  let parts: { label: string; value: number }[] | null = null;
  let isNow = false;
  if (now !== null) {
    const local = londonNow(now);
    const target = new Date(local);
    target.setUTCHours(hour, m, 0, 0);
    const daysAhead = (5 - local.getUTCDay() + 7) % 7;
    target.setUTCDate(target.getUTCDate() + daysAhead);
    const end = new Date(target.getTime() + 45 * 60 * 1000); // until Jamā'ah has finished
    if (daysAhead === 0 && local >= target && local < end) isNow = true;
    else if (local >= target) target.setUTCDate(target.getUTCDate() + 7);
    const diff = Math.max(0, Math.floor((target.getTime() - local.getTime()) / 1000));
    parts = [
      { label: "Days", value: Math.floor(diff / 86400) },
      { label: "Hours", value: Math.floor((diff % 86400) / 3600) },
      { label: "Minutes", value: Math.floor((diff % 3600) / 60) },
      { label: "Seconds", value: diff % 60 },
    ];
  }

  return (
    <div className="rounded-3xl border border-gold-200/30 p-6">
      <p className="text-xs font-bold tracking-[0.2em] text-gold-200 uppercase">
        {isNow ? "Jummah is happening now" : "Next Khutba in"}
      </p>
      {/* Screen readers get the summary below, not a value that changes every second. */}
      <dl aria-hidden className="mt-4 grid grid-cols-4 gap-2 text-center">
        {(parts ?? ["Days", "Hours", "Minutes", "Seconds"].map((label) => ({ label, value: -1 }))).map((p) => (
          <div key={p.label} className="flex flex-col-reverse rounded-2xl bg-white/5 px-1 py-3">
            <dt className="mt-1.5 text-[0.6875rem] tracking-[0.12em] text-teal-100 uppercase">{p.label}</dt>
            <dd className="font-display text-[2rem] leading-none font-bold text-gold-200 tabular-nums sm:text-[2.25rem]">
              {p.value < 0 ? "–" : String(p.value).padStart(2, "0")}
            </dd>
          </div>
        ))}
      </dl>
      <p className="sr-only">Khutba every Friday at {khutba} pm.</p>
    </div>
  );
}
