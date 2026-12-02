/**
 * Time-bound notices from the live site.
 *
 * On muallimacademy.org (crawled 2 December 2026) every one of these blocks exists in the
 * page but is hidden on desktop, tablet and mobile. They default to `enabled: false` here so the new
 * site shows exactly what visitors see today. Flip `enabled` to `true` (and update the
 * wording/date) when a notice should go live again.
 */
export const notices = {
  /** Homepage announcement banner (was the hero slider). */
  announcement: {
    enabled: false,
    title: "RAMADAN MUBARAK",
    subtitle: "1446 HIJR",
    quote: "When Ramadan arrives, the gates of paradise are opened and the gates of hell are closed,",
    source: "Bukhari & Muslim",
  },

  /** Homepage Eid prayer notice. */
  eid: {
    enabled: false,
    title: "Eid Ul ADHA Prayer Time",
    date: "Wednesday 27th May 2026",
    time: "Jama’ah: 9:00 AM",
    note: "open for both BROTHERS & SISTERS",
    location: { label: "Victoria Hall, Harrow, HA1 6QT", href: "https://maps.app.goo.gl/Ver6pCFDiKg798NWA" },
  },

  /** Shown on the homepage and on /adults-quran-class/. */
  adultClassOnHold: {
    enabled: false,
    lines: ["The Adult Qur’an Class is currently on hold", "due to Ramadan and the holiday break,", "until further notice."],
  },

  /** Quote at the foot of /online-donation/. */
  donationQuote: {
    enabled: false,
    text: "O believers! Donate from the best of what you have earned and of what we have produced for you from the earth. Do not pick out worthless things for donation, which you yourselves would only accept with closed eyes. And know that Allah is Self-Sufficient, Praiseworthy.",
    source: "Surah Al-Baqarah 267",
  },
} as const;
