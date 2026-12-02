/**
 * Every image on the site is referenced from here.
 *
 * To swap a placeholder for a real photo:
 *   1. put the file in /public/images (e.g. /public/images/photos/jummah.jpg)
 *   2. change `src` (and `width`/`height` to the photo's real size) below
 *   3. update `alt` so it describes the new picture
 * JPG/PNG/WebP files are optimised automatically by next/image.
 */
export type SiteImage = { src: string; alt: string; width: number; height: number };

const scene = (name: string, alt: string): SiteImage => ({
  src: `/images/illustrations/${name}.svg`,
  alt,
  width: 1200,
  height: 800,
});
const tile = (name: string, alt: string): SiteImage => ({
  src: `/images/illustrations/${name}.svg`,
  alt,
  width: 600,
  height: 600,
});

export const images = {
  logo: {
    src: "/images/brand/muallim-academy-logo.png",
    alt: "Muallim Academy",
    width: 291,
    height: 322,
  },

  hero: scene("hero-mosque", "Illustration of a domed mosque with two minarets beneath a crescent moon"),
  madrasa: scene("madrasa", "Illustration of a madrasa building with arched doorways and a flag"),
  adultsQuranClass: scene("adults-quran-class", "Illustration of an open Quran resting on a wooden stand"),
  adultsQuranLantern: scene("adults-quran-lantern", "Illustration of a glowing lantern"),
  jummahPrayer: scene("jummah-prayer", "Illustration of a mosque where the community gathers for Jummah prayer"),
  funeralAdvice: scene("funeral-advice", "Illustration of an olive branch beneath a crescent moon"),
  funeralDocuments: scene("funeral-documents", "Illustration of an open book on a stand"),
  volunteering: scene("volunteering", "Illustration of an open hand beneath a heart"),
  donation: scene("donation", "Illustration of an open hand receiving a coin marked with a heart"),

  qaida: tile("subject-qaida", "Illustration of letter tiles for learning the Qaida"),
  quran: tile("subject-quran", "Illustration of an open Quran on a stand"),
  tajweed: tile("subject-tajweed", "Illustration of a book with sound waves, representing Tajweed recitation"),
  arabic: tile("subject-arabic", "Illustration of a calligraphy pen and ink stroke"),
  islamicStudies: tile("subject-islamic-studies", "Illustration of a traditional lantern"),

  khutba: tile("khutba", "Illustration of a minbar, the pulpit from which the khutba is given"),
  jamaah: tile("jamaah", "Illustration of prayer mats laid in a row for congregational prayer"),
  boysAndGirls: tile("boys-and-girls", "Illustration of two children"),

  bankTransfer: tile("bank-transfer", "Illustration of a bank building"),
  justGiving: tile("justgiving", "Illustration of a wrapped gift"),
  cardPayments: tile(
    "card-payments",
    "Illustration of payment cards. Visa, Mastercard, Maestro, Google Pay and Apple Pay are accepted",
  ),
} satisfies Record<string, SiteImage>;
