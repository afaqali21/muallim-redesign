#!/usr/bin/env node
/**
 * Generates src/content/prayer-times.json from the public Aladhan API.
 *
 *   npm run prayer-times            # 12 months starting this month
 *   npm run prayer-times -- 2027 1  # 12 months starting January 2027
 *
 * The JSON file is the site's default prayer-time source. If the mosque publishes
 * its own timetable, replace the file's "days" entries with those times instead
 * (same shape, 24-hour "HH:MM" strings) — no code changes needed.
 */
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const CITY = process.env.PRAYER_CITY ?? "Harrow";
const COUNTRY = process.env.PRAYER_COUNTRY ?? "United Kingdom";
// 15 = Moonsighting Committee Worldwide. See https://aladhan.com/calculation-methods
const METHOD = process.env.PRAYER_METHOD ?? "15";
// 1 = Hanafi Asr, 0 = Shafi'i (standard)
const SCHOOL = process.env.PRAYER_SCHOOL ?? "1";

const now = new Date();
const startYear = Number(process.argv[2] ?? now.getFullYear());
const startMonth = Number(process.argv[3] ?? now.getMonth() + 1);

const clean = (t) => t.slice(0, 5); // "07:42 (GMT)" -> "07:42"
const days = {};

for (let i = 0; i < 12; i++) {
  const d = new Date(Date.UTC(startYear, startMonth - 1 + i, 1));
  const year = d.getUTCFullYear();
  const month = d.getUTCMonth() + 1;
  const url = `https://api.aladhan.com/v1/calendarByCity/${year}/${month}?city=${encodeURIComponent(CITY)}&country=${encodeURIComponent(COUNTRY)}&method=${METHOD}&school=${SCHOOL}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Aladhan ${res.status} for ${year}-${month}`);
  const { data } = await res.json();
  for (const day of data) {
    const [dd, mm, yyyy] = day.date.gregorian.date.split("-");
    const t = day.timings;
    days[`${yyyy}-${mm}-${dd}`] = {
      fajr: clean(t.Fajr),
      sunrise: clean(t.Sunrise),
      dhuhr: clean(t.Dhuhr),
      asr: clean(t.Asr),
      sunset: clean(t.Sunset),
      maghrib: clean(t.Maghrib),
      isha: clean(t.Isha),
    };
  }
  process.stdout.write(`fetched ${year}-${String(month).padStart(2, "0")}\n`);
}

const out = {
  meta: {
    location: `${CITY}, ${COUNTRY}`,
    timezone: "Europe/London",
    source: `Aladhan API (method ${METHOD}, school ${SCHOOL})`,
    generated: new Date().toISOString().slice(0, 10),
  },
  days,
};

const target = fileURLToPath(new URL("../src/content/prayer-times.json", import.meta.url));
await writeFile(target, JSON.stringify(out, null, 1) + "\n");
console.log(`wrote ${Object.keys(days).length} days to ${target}`);
