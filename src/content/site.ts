/**
 * Shared details used across the site. All text is copied verbatim from
 * https://muallimacademy.org (crawled 2 December 2026).
 */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://muallimacademy.org").replace(/\/$/, "");

export const site = {
  name: "Muallim Academy",
  phone: { label: "+44 7476 999283", href: "tel:+447476999283" },
  whatsapp: { label: "0208 427 0020", href: "https://wa.me/442084270020" },
  email: { label: "admin@muallimacademy.org", href: "mailto:admin@muallimacademy.org" },
  charityNumber: "1142455",
  website: { label: "www.muallimacademy.org", href: "https://www.muallimacademy.org/" },
  social: [
    { name: "Facebook", href: "https://www.facebook.com/muallim.academy/", icon: "facebook" },
    { name: "Instagram", href: "https://www.instagram.com/muallim_academy/", icon: "instagram" },
    { name: "Twitter", href: "https://twitter.com/muallimacademy", icon: "x" },
    { name: "TikTok", href: "https://www.tiktok.com/@muallim.academy0", icon: "tiktok" },
    { name: "YouTube", href: "https://www.youtube.com/@muallim-academy", icon: "youtube" },
  ],
  credits: {
    designedBy: { label: "Global Marketing Firm", href: "https://globalmarketingfirm.co.uk/" },
    managedBy: { label: "B2B It Solutions", href: "https://b2b-solutions.pk/" },
  },
} as const;

/** Footer address blocks, line breaks as on the live site. */
export const footerBlocks = {
  registered: {
    heading: "Registered Address",
    lines: ["124 City Road,", "London,", "EC1V 2NX"],
  },
  madrasa: {
    heading: "Madrasa Location",
    lines: ["Harrow High School", "Gayton Road,", "Harrow HA1 2JG,", "United Kingdom"],
  },
  jummah: {
    heading: "Jummah Prayer & Adults Quran Class Location",
    lines: ["Victoria Hall,", "Harrow HA1 6QT,", "United Kingdom"],
  },
} as const;

export type NavItem = { label: string; href: string };

/** Header navigation (order from the redesign brief). Donate and Register Now are buttons. */
export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Madrasa", href: "/madrasa/" },
  { label: "Adults Quran Class", href: "/adults-quran-class/" },
  { label: "Jummah Prayer", href: "/jummah-prayer/" },
  { label: "Funeral Advice", href: "/funeral-advice/" },
  { label: "Volunteering", href: "/volunteering/" },
  { label: "Contact Us", href: "/contact-us/" },
];

export const registerHref = "/register-now/";

export const donationHref = "/online-donation/";
