/**
 * Times, fees, terms and places shared by several pages.
 * Change them here and every page that shows them updates.
 */

export const subjects = [
  { n: "01", name: "Qaida", arabic: "أ ب ت", text: "The foundations of reading Arabic letters and sounds." },
  { n: "02", name: "Quran", arabic: "القرآن", text: "Recitation and memorisation with care and consistency." },
  { n: "03", name: "Tajweed", arabic: "تجويد", text: "The rules of beautiful, correct recitation." },
  { n: "04", name: "Arabic", arabic: "عربي", text: "Language skills to understand what is recited." },
  { n: "05", name: "Islamic Studies", arabic: "دراسات", text: "Seerah, Fiqh and Aqeedah — beyond memorisation." },
] as const;

export const jummah = { khutba: "12:15", jamaah: "12:45" } as const;

export const madrasa = {
  ages: "Boys & girls aged 5–15",
  days: "Monday–Wednesday",
  time: "5:00–6:30 pm",
  place: "Harrow High School, Gayton Road, HA1 2JG",
} as const;

/** Fees per term and per year (three terms). */
export const fees = [
  { label: "1 child", term: "£150", year: "£450" },
  { label: "2 children", term: "£285", year: "£855" },
  { label: "3 children", term: "£420", year: "£1,260" },
] as const;

export const terms = [
  { name: "Term 1", starts: "4 September" },
  { name: "Term 2", starts: "8 January" },
  { name: "Term 3", starts: "15 April" },
] as const;

export const adultSessions = [
  {
    title: "Absolute Beginners",
    text: "This session is designed for those new to Quran reading or who cannot read Arabic. We will start from the basics, including learning the Arabic alphabet and simple words. You don’t need any prior knowledge.",
    time: "7:45 – 8:00 PM",
  },
  {
    title: "Intermediate Learners",
    text: "This session is for individuals who have a basic understanding of Quran reading and wish to improve and widen their skills. We will focus on enhancing reading fluency, pronunciation, and comprehension.",
    time: "8:00 – 9:00 PM",
  },
] as const;

export const places = {
  victoriaHall: {
    name: "Victoria Hall",
    lines: ["Victoria Hall, 1-3 St Johns Rd,", "Harrow, Middlesex,", "HA1 6QT"],
    entrance: "The main entrance is located next to St John Baptist Church, Sheepcote Rd, Harrow, HA1 2JE",
    map: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d9916.914593027377!2d-0.3313641!3d51.5823727!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487613ed4bc5c5fd%3A0xf5e3f029f80cbbb1!2sJummah%20Prayer%20in%20Harrow%20-%20Muallim%20Academy!5e0!3m2!1sen!2s!4v1718964108653!5m2!1sen!2s",
  },
  harrowHigh: {
    name: "Harrow High School",
    lines: ["Harrow High School", "Gayton Road,", "Harrow HA1 2JG"],
    map: "https://maps.google.com/maps?q=Harrow%20High%20School%2C%20Gayton%20Rd%2C%20Harrow%2C%20HA1%202JG&t=m&z=14&output=embed&iwloc=near",
  },
  registered: {
    name: "Registered address",
    lines: ["124 City Road,", "London,", "EC1V 2NX"],
    map: "https://maps.google.com/maps?q=124%20City%20Road%2C%20London%2C%20EC1V%202NX&t=m&z=14&output=embed&iwloc=near",
  },
} as const;
