import { cacheLife } from "next/cache";
import timetable from "@/content/prayer-times.json";

/**
 * Replaceable prayer-time provider.
 *
 *   PRAYER_TIMES_SOURCE=aladhan  (default) fetch today's Harrow times from api.aladhan.com
 *                                (method 15), falling back to the JSON file if the API fails
 *   PRAYER_TIMES_SOURCE=json     read src/content/prayer-times.json only
 *
 * To use the mosque's own timetable, replace the "days" in prayer-times.json
 * (keys "YYYY-MM-DD", values 24-hour "HH:MM"). To use a different API, add a
 * provider below that returns `DayTimes`.
 */

export type DayTimes = {
  fajr: string;
  sunrise: string;
  dhuhr: string;
  asr: string;
  sunset: string;
  maghrib: string;
  isha: string;
};

export type PrayerTimes = { date: string; times: DayTimes };

const TZ = "Europe/London";

function todayInLondon(): string {
  // en-CA formats as YYYY-MM-DD
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date());
}

function fromJson(date: string): DayTimes | null {
  const days = timetable.days as Record<string, DayTimes>;
  return days[date] ?? null;
}

async function fromAladhan(date: string): Promise<DayTimes | null> {
  const [y, m, d] = date.split("-");
  const city = process.env.PRAYER_CITY ?? "Harrow";
  const country = process.env.PRAYER_COUNTRY ?? "United Kingdom";
  const method = process.env.PRAYER_METHOD ?? "15";
  const school = process.env.PRAYER_SCHOOL ?? "1";
  const url = `https://api.aladhan.com/v1/timingsByCity/${d}-${m}-${y}?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=${method}&school=${school}`;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) return null;
    const { data } = (await res.json()) as { data: { timings: Record<string, string> } };
    const t = (k: string) => data.timings[k].slice(0, 5);
    return {
      fajr: t("Fajr"),
      sunrise: t("Sunrise"),
      dhuhr: t("Dhuhr"),
      asr: t("Asr"),
      sunset: t("Sunset"),
      maghrib: t("Maghrib"),
      isha: t("Isha"),
    };
  } catch {
    return null;
  }
}

/**
 * Today's times. Cached and baked into the static page, refreshed every 30 minutes,
 * so the date rolls over shortly after midnight without making pages dynamic.
 */
export async function getPrayerTimes(): Promise<PrayerTimes | null> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 1800, expire: 86400 });

  const date = todayInLondon();
  const times =
    process.env.PRAYER_TIMES_SOURCE === "json"
      ? fromJson(date)
      : ((await fromAladhan(date)) ?? fromJson(date));
  return times ? { date, times } : null;
}

/** "07:46" → "7:46 am" (the live site's format). */
export function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** "15:52" → "3:52" (compact 12-hour clock used in the top bar). */
export function formatShort(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  return `${h % 12 === 0 ? 12 : h % 12}:${String(m).padStart(2, "0")}`;
}
