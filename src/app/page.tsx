import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { ButtonLink, Card, Container, Illustration, Ornament, Section, SmartLink } from "@/components/ui";
import { images } from "@/content/images";
import { notices } from "@/content/notices";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Muallim Academy – Muallim Academy is an Islamic based education centre in Harrow",
  path: "/",
});

const subjects = [
  { label: "QAIDA", image: images.qaida },
  { label: "QURAN", image: images.quran },
  { label: "TAJWEED", image: images.tajweed },
  { label: "ARABIC", image: images.arabic },
  { label: "ISLAMIC STUDIES", image: images.islamicStudies },
];

const quickLinks = [
  { label: "Madrasa", href: "/madrasa/", image: images.madrasa },
  { label: "Jumma prayer", href: "/jummah-prayer/", image: images.jummahPrayer },
  { label: "Adult Quran Class", href: "/adults-quran-class/", image: images.adultsQuranClass },
  { label: "Volunteering", href: "/volunteering/", image: images.volunteering },
  { label: "Funeral", href: "/funeral-advice/", image: images.funeralAdvice },
  { label: "Donation", href: "/online-donation/", image: images.donation },
];

export default function HomePage() {
  const { announcement, eid, adultClassOnHold } = notices;

  return (
    <>
      {/* 1 · Announcement banner (hidden on the live site — see src/content/notices.ts) */}
      {announcement.enabled ? (
        <section aria-labelledby="announcement" className="bg-gold-100 py-10 text-center">
          <Container>
            <h2 id="announcement" className="text-3xl font-semibold sm:text-4xl">
              {announcement.title}
            </h2>
            <p className="mt-1 font-semibold tracking-[0.2em] text-gold-700">{announcement.subtitle}</p>
            <blockquote className="mx-auto mt-4 max-w-xl text-lg text-stone">
              <p>{announcement.quote}</p>
              <footer className="mt-2 text-sm font-semibold text-pine-800">{announcement.source}</footer>
            </blockquote>
          </Container>
        </section>
      ) : null}

      {/* 2 · Hero */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden bg-pine-900 text-ivory">
        <div aria-hidden className="bg-geometric motion-drift absolute inset-0 opacity-70" />
        <div aria-hidden className="absolute -left-40 -bottom-20 size-[32rem] rounded-full bg-[radial-gradient(closest-side,rgb(29_110_98/0.55),transparent)]" />
        <Container className="relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Ornament className="mb-6" />
            <h1 id="hero-title" className="motion-rise text-5xl leading-[1.05] font-semibold tracking-tight text-ivory sm:text-7xl">
              MUALLIM
              <span className="block text-gold-200">ACADEMY</span>
            </h1>
            <div className="motion-fade-up mt-10 flex flex-wrap gap-3" style={{ ["--delay" as string]: "180ms" }}>
              <ButtonLink href="/register-now/" variant="gold">
                Register Now
              </ButtonLink>
              <ButtonLink href="/online-donation/" variant="light" icon="heart">
                Donation
              </ButtonLink>
            </div>
          </div>
          <div className="motion-float relative mx-auto hidden w-full max-w-lg sm:block">
            <div aria-hidden className="absolute -inset-3 rounded-[2rem] border border-gold-400/40" />
            <Illustration image={images.hero} priority sizes="(min-width: 1024px) 512px, 90vw" rounded="rounded-[1.75rem]" />
          </div>
        </Container>
      </section>

      {/* 3 · Eid prayer notice (hidden on the live site — see src/content/notices.ts) */}
      {eid.enabled ? (
        <section aria-labelledby="eid-title" className="bg-sand py-12">
          <Container>
            <Card className="flex flex-col gap-6 border-gold-300 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="eid-title" className="text-2xl font-semibold sm:text-3xl">
                  {eid.title}
                </h2>
                <p className="mt-2 text-stone">{eid.date}</p>
                <p className="mt-1 text-xl font-semibold text-pine-800">{eid.time}</p>
                <p className="mt-1 text-sm font-semibold tracking-wide text-gold-700">{eid.note}</p>
              </div>
              <SmartLink
                href={eid.location.href}
                className="inline-flex items-center gap-2 font-semibold text-pine-800 underline decoration-gold-500 underline-offset-4"
              >
                <Icon name="pin" className="size-5" />
                {eid.location.label}
              </SmartLink>
            </Card>
          </Container>
        </section>
      ) : null}

      {/* 4 · Islamic Studies intro */}
      <Section tone="ivory" className="bg-geometric">
        <div className="mx-auto max-w-3xl text-center">
          <Ornament className="mx-auto mb-6" />
          <p className="font-display text-2xl leading-snug text-pine-900 sm:text-3xl">
            Within Islamic Studies, our curriculum extends beyond mere memorisation to delve into the profound
            understanding of Seerah, Fiqh, and Aqeedah, fostering a holistic grasp of Islamic principles
          </p>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {subjects.map((s, i) => (
            <li
              key={s.label}
              className={`group rounded-[var(--radius-card)] border border-pine-100 bg-white p-4 text-center shadow-sm ${
                i === subjects.length - 1 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <Image
                src={s.image.src}
                alt={s.image.alt}
                width={s.image.width}
                height={s.image.height}
                sizes="(min-width: 1024px) 200px, 45vw"
                className="mx-auto aspect-square w-full max-w-40 rounded-2xl object-cover transition duration-500 group-hover:scale-105 group-hover:-rotate-2"
              />
              <p className="mt-4 text-sm font-bold tracking-[0.14em] text-pine-800">{s.label}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <ButtonLink href="/madrasa/" variant="pine" srContext="about our Madrasa">
            LEARN MORE
          </ButtonLink>
        </div>
      </Section>

      {/* 5 · Adult class on-hold notice (hidden on the live site) */}
      {adultClassOnHold.enabled ? (
        <div className="bg-gold-100 py-8 text-center">
          <Container>
            <h2 className="text-xl font-semibold sm:text-2xl">{adultClassOnHold.lines.join(" ")}</h2>
          </Container>
        </div>
      ) : null}

      {/* 6 · Adults Quran Class */}
      <Section tone="sand" labelledBy="adults-title">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <Illustration image={images.adultsQuranClass} sizes="(min-width: 1024px) 560px, 100vw" />
          </div>
          <div className="order-1 lg:order-2">
            <Ornament className="mb-5" />
            <h2 id="adults-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">
              ADULTS QURAN CLASS
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-stone">
              join us every Tuesday evening for our Quran classes tailored specifically for adults. It’s never too
              late to embark on a journey of learning and spiritual enrichment. Whether you’re a beginner seeking to
              develop a foundational understanding or someone looking to deepen your existing knowledge, our classes
              are open to individuals of all levels.
            </p>
            <div className="mt-8">
              <ButtonLink href="/adults-quran-class/" variant="pine" srContext="about the Adults Quran Class">
                LEARN MORE
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      {/* 7 · Jummah prayer */}
      <Section tone="pine" labelledBy="jummah-title">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="text-lg leading-relaxed text-pine-100">
              We are pleased to invite the entire community to join us for Jummah prayers at Victoria Hall in Harrow.
            </p>
            <h2 id="jummah-title" className="mt-6 text-4xl font-semibold tracking-tight text-ivory sm:text-5xl">
              Jamā’ah Prayer
            </h2>
            <div className="mt-8">
              <ButtonLink href="/jummah-prayer/" variant="gold" srContext="about Jummah Prayer">
                LEARN MORE
              </ButtonLink>
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              { label: "KHUTBA", time: "12:15 PM", image: images.khutba },
              { label: "Jamā’ah", time: "12:45 PM", image: images.jamaah },
            ].map((slot) => (
              <li key={slot.label} className="rounded-[var(--radius-card)] bg-ivory p-5 text-pine-950">
                <Image
                  src={slot.image.src}
                  alt={slot.image.alt}
                  width={slot.image.width}
                  height={slot.image.height}
                  sizes="(min-width: 640px) 260px, 90vw"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
                <h3 className="mt-5 font-sans text-sm font-bold tracking-[0.16em] text-gold-700">{slot.label}</h3>
                <p className="font-display text-4xl font-semibold text-pine-900">{slot.time}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 8 · Funeral Advice & Volunteering */}
      <Section tone="ivory">
        <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              id: "funeral-title",
              title: "FUNERAL ADVICE",
              text: "Funeral arrangements, including body preparation, transportation, and burial, are facilitated once the necessary burial documents are obtained…",
              href: "/funeral-advice/",
              image: images.funeralAdvice,
              sr: "about Funeral Advice",
            },
            {
              id: "volunteering-title",
              title: "Volunteering",
              text: "We need volunteers to lend a helping hand in setting up one hour before Jummah prayers each week. Your assistance in preparing the…",
              href: "/volunteering/",
              image: images.volunteering,
              sr: "about Volunteering",
            },
          ].map((card) => (
            <article
              key={card.id}
              aria-labelledby={card.id}
              className="flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-pine-100 bg-white shadow-sm"
            >
              <Illustration image={card.image} rounded="" sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[3/2]" />
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <h2 id={card.id} className="text-2xl font-semibold sm:text-3xl">
                  {card.title}
                </h2>
                <p className="mt-3 flex-1 leading-relaxed text-stone">{card.text}</p>
                <div className="mt-6">
                  <ButtonLink href={card.href} variant="outline" srContext={card.sr}>
                    READ MORE
                  </ButtonLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* 9 · Our Madrassa quick links */}
      <Section tone="sand" labelledBy="our-madrassa">
        <div className="text-center">
          <Ornament className="mx-auto mb-5" />
          <h2 id="our-madrassa" className="text-3xl font-semibold tracking-tight sm:text-4xl">
            OUR MADRASSA
          </h2>
          <p className="mt-2 text-sm font-bold tracking-[0.25em] text-gold-700">MUALLIM ACADEMY</p>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {quickLinks.map((q) => (
            <li key={q.href}>
              <Link
                href={q.href}
                className="group block h-full overflow-hidden rounded-[var(--radius-card)] border border-pine-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-pine-900/10"
              >
                <Image
                  src={q.image.src}
                  alt=""
                  width={q.image.width}
                  height={q.image.height}
                  sizes="(min-width: 1024px) 360px, 50vw"
                  className="aspect-[3/2] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="flex items-center justify-between gap-2 p-4 sm:p-5">
                  <h3 className="text-lg font-semibold sm:text-xl">{q.label}</h3>
                  <Icon name="arrowRight" className="size-5 shrink-0 text-gold-600 transition group-hover:translate-x-1" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
