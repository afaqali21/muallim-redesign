import { cacheLife } from "next/cache";
import timetable from "@/content/prayer-times.json";

/**
 * Replaceable prayer-time provider.
 *
 * The header (top bar) and the Jummah page use getSlmccPrayerTimes(), which reads
 * https://www.slmcc.co.uk/prayertimes/ and falls back to the sources below.
 * Everything else uses getPrayerTimes():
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

/** Congregation (jamā'ah) times, when the source publishes them. */
export type IqamahTimes = Partial<Record<"fajr" | "dhuhr" | "asr" | "maghrib" | "isha", string>>;

export type PrayerTimes = { date: string; times: DayTimes; iqamah?: IqamahTimes };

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

const SLMCC_URL = "https://www.slmcc.co.uk/prayertimes/";

/** "6:10 am" → "06:10" */
function to24h(text: string): string | null {
  const m = /^(\d{1,2}):(\d{2})\s*(am|pm)$/i.exec(text.trim());
  if (!m) return null;
  let h = Number(m[1]) % 12;
  if (m[3].toLowerCase() === "pm") h += 12;
  return `${String(h).padStart(2, "0")}:${m[2]}`;
}

/**
 * Parses the "Daily Prayer Time" plugin table on the SLMCC page. Returns null if
 * the layout changed or the page shows a different day, so the next source is used.
 */
export function parseSlmcc(html: string, date: string): { times: DayTimes; iqamah: IqamahTimes } | null {
  // The page header reads e.g. "10 December 2026"; make sure it is today's table.
  const heading = /class="[^"]*dptTimetable[^"]*">[\s\S]*?<th[^>]*>\s*(\d{1,2} [A-Za-z]+ \d{4})/.exec(html)?.[1];
  if (!heading) return null;
  const shown = new Date(`${heading} 12:00 UTC`);
  if (Number.isNaN(shown.getTime()) || shown.toISOString().slice(0, 10) !== date) return null;

  // Vertical table rows: <th class="prayerName">Fajr</th><td class="begins">6:10 am</td> <td class="jamah">6:30 am</td>
  const begins: Record<string, string> = {};
  const iqamah: Record<string, string> = {};
  const row = /<th class="prayerName[^"]*">\s*([A-Za-z]+)\s*<\/th>\s*<td[^>]*>\s*([^<]+?)\s*<\/td>(?:\s*<td class="jamah[^"]*">\s*([^<]+?)\s*<\/td>)?/g;
  for (const m of html.matchAll(row)) {
    // The midday prayer is "Zuhr", and "Jumuah" on Fridays.
    const raw = m[1].toLowerCase();
    const name = ["zuhr", "dhuhr", "jumuah", "jummah", "jumah"].includes(raw) ? "dhuhr" : raw;
    if (name in begins) continue; // only the first table
    const b = to24h(m[2]);
    if (b) begins[name] = b;
    const j = m[3] ? to24h(m[3]) : null;
    if (j) iqamah[name] = j;
  }

  const { fajr, sunrise, dhuhr, asr, maghrib, isha } = begins;
  if (!fajr || !sunrise || !dhuhr || !asr || !maghrib || !isha) return null;
  // SLMCC does not publish sunset; Maghrib begins at sunset.
  return { times: { fajr, sunrise, dhuhr, asr, sunset: maghrib, maghrib, isha }, iqamah };
}

async function fromSlmcc(date: string): Promise<{ times: DayTimes; iqamah: IqamahTimes } | null> {
  try {
    const res = await fetch(SLMCC_URL, {
      signal: AbortSignal.timeout(10000),
      headers: { "User-Agent": "Mozilla/5.0 (compatible; prayer-times-reader)" },
    });
    if (!res.ok) return null;
    return parseSlmcc(await res.text(), date);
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

/**
 * Today's times from the SLMCC timetable (header and Jummah page),
 * falling back to getPrayerTimes() if that page can't be read.
 */
export async function getSlmccPrayerTimes(): Promise<PrayerTimes | null> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 1800, expire: 86400 });

  const date = todayInLondon();
  const slmcc = await fromSlmcc(date);
  return slmcc ? { date, ...slmcc } : getPrayerTimes();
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
