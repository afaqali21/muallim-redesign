# Muallim Academy — website redesign

A new design for [muallimacademy.org](https://muallimacademy.org), rebuilt from WordPress + Elementor in
**Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · next/image · next/font**.

Only the design changed. Text, page URLs, titles and contact details are copied from the live site (crawled
2 December 2026). The full crawl is in [docs/content-audit.md](docs/content-audit.md).

---

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in keys (all optional for local dev)
npm run dev                  # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / serve it |
| `npm run lint` · `npm run typecheck` | ESLint · TypeScript |
| `npm run prayer-times` | Refresh `src/content/prayer-times.json` (next 12 months, from Aladhan) |

Requires Node.js 20.9+.

No API keys are needed. Note that a Contact Us message sent while testing locally is a real email to
admin@muallimacademy.org.

---

## Environment variables

Set these in `.env.local` locally and in **Vercel → Project → Settings → Environment Variables**.
`.env.example` lists them all.

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | yes (prod) | Canonical URLs, sitemap, robots. Default `https://muallimacademy.org` |
| `PRAYER_TIMES_SOURCE` | no | `json` (default) or `aladhan` (live API, falls back to JSON) |
| `PRAYER_CITY`, `PRAYER_COUNTRY`, `PRAYER_METHOD`, `PRAYER_SCHOOL` | no | Aladhan settings (defaults: Harrow, United Kingdom, 15, 1 = Hanafi Asr) |

---

## Deploying to Vercel

1. Push this folder to a Git repository (GitHub/GitLab/Bitbucket).
2. In Vercel: **Add New → Project**, import the repo. The framework is detected as Next.js; keep the defaults.
3. Add the environment variables above (Production, plus Preview if you want forms/donations to work on previews).
4. Deploy. Then in **Settings → Domains** add `muallimacademy.org` and `www.muallimacademy.org`, and update DNS as Vercel
   instructs. Set `www` to redirect to the apex domain, which matches the canonical URLs.
5. **Activate the Contact Us form (one time):** send one test message from `/contact-us/` on the live site. FormSubmit
   emails admin@muallimacademy.org an "Activate Form" link. Click it, and from then on every message is delivered.
   That first test message is not forwarded. If the email doesn't arrive, check the spam folder.
6. Submit `https://muallimacademy.org/sitemap.xml` in Google Search Console.

Preview deployments automatically serve a `Disallow: /` robots.txt, so they are never indexed.

---

## How things work

### Pages & URLs
`trailingSlash: true` is set in `next.config.ts`, so every page lives at the same path as on WordPress
(`/madrasa/`, `/contact-us/`, …). A path without the slash 308-redirects to the version with it. Every page is
statically prerendered and refreshed every 30 minutes so the prayer times stay current. Each page sets the live
`<title>` and a canonical URL via `pageMetadata()` in `src/lib/seo.ts`.

### Editing content
- Page text lives in each page file: `src/app/<route>/page.tsx`.
- Shared details (phone numbers, email, addresses, socials, navigation) live in `src/content/site.ts`.
- **Time-bound notices** live in `src/content/notices.ts`: the Ramadan banner, Eid prayer time, "Adult class on hold" and the
  donation-page quote. These blocks are hidden on the live site today, so they start with `enabled: false`. Set
  `enabled: true` and update the text to show one.

### Images
All images are listed in `src/content/images.ts`. The photos in `public/images/photos/` are free CC0 / public-domain
stock (sources in [docs/image-credits.md](docs/image-credits.md)). To use the academy's own photos, replace a file, or
put a new one in `/public/images/photos/` and change that entry's `src`, `width`, `height` and `alt`. JPG/PNG/WebP
files are optimised automatically. Subject, prayer-time and donation icons are gold eight-point-star medallions drawn
in code (`Medallion` in `src/components/ui.tsx`). The logo is the original `M-logo.png`, in `public/images/brand/`.

### Design
Source: design/muallim-home-design.html. Deep teal (#0b3b36 / #062421), ivory, sand and gold; tokens in `src/app/globals.css`.
Cormorant Garamond headings, Manrope body text, Amiri for Arabic words (next/font). Shared pieces: `PageHero`
(src/components/page-hero.tsx), `SubjectGrid`, `FeesTable`, `TermTimeline`, `CtaPanel`, `LocationCard` (src/components/sections.tsx),
and the star motif / rotating `Medallion` (src/components/ui.tsx). Times, fees, terms and addresses live in
`src/content/programmes.ts`. Motion is CSS only and switches off for prefers-reduced-motion; add `.calm` to a page to keep it still.
Prayer times come from the Aladhan API (Harrow, method 15) with `src/content/prayer-times.json` as the fallback
(set PRAYER_TIMES_SOURCE=json to use only the file).

### Prayer times
`src/lib/prayer-times.ts` provides today's times (Europe/London) to the top bar ("Sunrise At", "Sunset At" and the
**Namaz Timings** dropdown).
- **Default:** `src/content/prayer-times.json`, covering Dec 2026 – Nov 2027 from the Aladhan API. Re-run
  `npm run prayer-times` yearly, or replace its `days` with the mosque's own timetable (`"YYYY-MM-DD": { fajr, sunrise,
  dhuhr, asr, sunset, maghrib, isha }` in 24-hour `HH:MM`).
- **Live API:** set `PRAYER_TIMES_SOURCE=aladhan`.
- **Another source:** add a provider function in `prayer-times.ts` that returns the same shape.

Please check the calculation method with the Imam. The defaults are Moonsighting Committee and Hanafi Asr.

### Forms
| Page | Form | Notes |
|---|---|---|
| `/register-now/` | **Jotform 230223630764045** "Request to register", the same form as on the live site | Embedded with Jotform's iframe embed and auto-resize handler (`src/components/forms/jotform-embed.tsx`). Submissions go wherever the Jotform account sends them today. |
| `/adult-quran-class/` | **Jotform 231153873400347** "Adults Quran Class", the same form as on the live site | Same embed. "Apply Now" on `/adults-quran-class/` links here. |
| `/contact-us/` | Native form: Your name*, Your email*, Subject*, Your message (optional), the same fields as the live Contact Form 7 form | Emailed to **admin@muallimacademy.org** by [FormSubmit](https://formsubmit.co), a free service with no account or API key (`src/components/forms/contact-form.tsx`). Fields are checked in the browser, a hidden honeypot plus a minimum fill time filter out bots, and Reply-To is set to the visitor's email so you can just hit Reply. To send to a different address, change `email` in `src/content/site.ts` and activate it once the same way. |

To change a Jotform's fields, edit the form in your Jotform account; the site picks up the change automatically. To
use a different form, change the `formId` in the page file. The live site used Jotform's older `jsform` script,
which writes the form with `document.write` and can't run in a React page. The iframe embed is Jotform's recommended
alternative and shows the identical form.

### Donations (`/online-donation/`)
- **Online donations:** the same **MyDona** widget as the live site (`https://donate.mydona.com/muallim-academy`), embedded
  in an iframe. Amounts, payment methods and receipts are managed in the MyDona account, so no keys are needed here.
- **Other ways to donate:** the bank transfer details, JustGiving link and SumUp "Donate Now / Click here" are unchanged.
- **Old `/feepayment` link:** still redirects to SumUp, so old links keep working.

---

## URL checklist — old site vs new site

| Old URL (live) | New route | File | Status |
|---|---|---|---|
| `/` | `/` | `src/app/page.tsx` | ✅ 200, same title, canonical `/` |
| `/adults-quran-class/` | `/adults-quran-class/` | `src/app/adults-quran-class/page.tsx` | ✅ 200 |
| `/madrasa/` | `/madrasa/` | `src/app/madrasa/page.tsx` | ✅ 200 |
| `/volunteering/` | `/volunteering/` | `src/app/volunteering/page.tsx` | ✅ 200 |
| `/funeral-advice/` | `/funeral-advice/` | `src/app/funeral-advice/page.tsx` | ✅ 200 |
| `/jummah-prayer/` | `/jummah-prayer/` | `src/app/jummah-prayer/page.tsx` | ✅ 200 |
| `/register-now/` | `/register-now/` | `src/app/register-now/page.tsx` | ✅ 200, same Jotform as live |
| `/contact-us/` | `/contact-us/` | `src/app/contact-us/page.tsx` | ✅ 200, CF7 replaced by native form |
| `/online-donation/` | `/online-donation/` | `src/app/online-donation/page.tsx` | ✅ 200, same MyDona embed as live |
| `/adult-quran-class/` *(not in nav; target of "Apply Now")* | `/adult-quran-class/` | `src/app/adult-quran-class/page.tsx` | ✅ 200, same Jotform as live |
| `/feepayment` *(redirect to SumUp)* | `/feepayment` → SumUp | `next.config.ts` redirect | ✅ 307 to `pay.sumup.com/r/s/QQZUCDC7` |
| `/sitemap.xml` | `/sitemap.xml` | `src/app/sitemap.ts` | ✅ lists the 10 pages |
| `/robots.txt` | `/robots.txt` | `src/app/robots.ts` | ✅ |

The live homepage's "LEARN MORE" / "READ MORE" / quick-link buttons pointed at `/mualim-dev/…`. Every one now uses
the clean path. No `/mualim-dev/` route or redirect exists, so those old paths return 404.

---

## Quality notes

- **Motion:** all CSS, defined at the end of `src/app/globals.css`, with no animation JavaScript.
  - On page load, headings rise into place, buttons fade in and the hero photo floats gently. The background pattern drifts very slowly.
  - Sections, cards and list items fade up as they scroll into view, using CSS scroll-driven animations. Browsers without support just show the content.
  - The header gains a shadow after scrolling, and buttons and tiles react on hover.
  - Everything is disabled when the visitor's system asks for reduced motion.

- **Accessibility:** semantic landmarks, a skip link, one `<h1>` per page, visible focus rings, keyboard-operable mobile
  menu and Namaz Timings dropdown (Escape closes them), labelled form fields with linked error messages, descriptive alt
  text, and AA colour contrast. Lighthouse accessibility scores 100 on all pages.
- **Lighthouse (local production build):**
  - Desktop: performance 99–100.
  - Mobile: performance 85–94, with LCP ≤ 1 s and CLS 0 on every page. The remaining blocking time is React's own hydration cost, measured on a local Windows machine.
  - Best practices: 100.
  - SEO: 92. The only failing item is the meta description, which the live site doesn't have either. Add one per page with `pageMetadata({ description })`.
