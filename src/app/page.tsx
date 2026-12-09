import { Header } from "@/components/layout/header";
import { CtaPanel, SubjectGrid } from "@/components/sections";
import {
  ArchEdge,
  Badge,
  Button,
  Card,
  Container,
  Eyebrow,
  GirihPattern,
  Medallion,
  Rosette,
  Section,
  SectionTitle,
  SmartLink,
  TextLink,
} from "@/components/ui";
import { notices } from "@/content/notices";
import { jummah, subjects } from "@/content/programmes";
import { SITE_URL, donationHref, registerHref, site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Muallim Academy – Muallim Academy is an Islamic based education centre in Harrow",
  path: "/",
});

/** Structured data so search engines understand the charity. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: site.name,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/images/brand/muallim-academy-logo.png`,
  description: "Muallim Academy is an Islamic based education centre in Harrow.",
  telephone: "+447476999283",
  email: "admin@muallimacademy.org",
  identifier: { "@type": "PropertyValue", propertyID: "Registered Charity Number (England & Wales)", value: site.charityNumber },
  address: {
    "@type": "PostalAddress",
    streetAddress: "124 City Road",
    addressLocality: "London",
    postalCode: "EC1V 2NX",
    addressCountry: "GB",
  },
  location: [
    {
      "@type": "Place",
      name: "Harrow High School (Madrasa)",
      address: { "@type": "PostalAddress", streetAddress: "Gayton Road", addressLocality: "Harrow", postalCode: "HA1 2JG", addressCountry: "GB" },
    },
    {
      "@type": "Place",
      name: "Victoria Hall (Jummah & Adults Quran Class)",
      address: { "@type": "PostalAddress", streetAddress: "1-3 St Johns Rd", addressLocality: "Harrow", postalCode: "HA1 6QT", addressCountry: "GB" },
    },
  ],
  sameAs: site.social.map((s) => s.href),
};

const marquee = [...subjects.map((s) => s.name), "Seerah", "Fiqh", "Aqeedah"];

export default function HomePage() {
  const { announcement, eid, adultClassOnHold } = notices;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Announcement banner (hidden on the live site — see src/content/notices.ts) */}
      {announcement.enabled ? (
        <section aria-labelledby="announcement" className="bg-sand py-10 text-center">
          <Container>
            <h2 id="announcement" className="text-4xl">
              {announcement.title}
            </h2>
            <Eyebrow className="mt-2">{announcement.subtitle}</Eyebrow>
            <blockquote className="mx-auto mt-4 max-w-xl font-display text-xl text-muted italic">
              <p>{announcement.quote}</p>
              <footer className="mt-2 font-sans text-sm font-semibold text-teal-900 not-italic">{announcement.source}</footer>
            </blockquote>
          </Container>
        </section>
      ) : null}

      {/* Hero */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden bg-hero text-ivory">
        <GirihPattern />
        <Header />

        <Container className="relative flex flex-wrap items-center gap-14 pt-10 pb-28 sm:pt-14 sm:pb-[120px]">
          <div className="min-w-0 flex-[1_1_520px]">
            <p className="up inline-flex items-center gap-2.5 rounded-full border border-gold-200/35 px-4 py-2 text-xs tracking-[0.2em] text-gold-200 uppercase">
              <span aria-hidden className="glow size-[7px] rounded-full bg-gold-200" />
              Islamic education in Harrow
            </p>
            <h1 id="hero-title" className="up-h d1 mt-7 text-[clamp(3.25rem,7vw,6rem)] leading-[0.98] tracking-[-0.01em] text-ivory">
              Rooted in the Quran.
              <br />
              <span className="font-medium text-gold-200 italic">Raised for life.</span>
            </h1>
            <p className="up d2 mt-7 max-w-[540px] text-lg leading-[1.7] text-teal-100">
              Our Islamic Studies curriculum goes beyond memorisation — nurturing understanding of Seerah, Fiqh and
              Aqeedah so every student carries their faith with knowledge and confidence.
            </p>
            <div className="up d3 mt-10 flex flex-wrap gap-3.5">
              <Button href={registerHref} size="lg" arrow>
                Register your child
              </Button>
              <Button href={donationHref} size="lg" variant="ghost">
                Support with a donation
              </Button>
            </div>
            <dl className="up d4 mt-14 flex flex-wrap gap-9 border-t border-gold-200/18 pt-7">
              {[
                ["5", "Core subjects"],
                ["Weekly", "Jummah at Victoria Hall"],
                ["All ages", "Children & adult classes"],
              ].map(([value, label]) => (
                <div key={label} className="flex flex-col-reverse">
                  <dt className="text-[0.8125rem] text-teal-200">{label}</dt>
                  <dd className="font-display text-[2.125rem] text-gold-200">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="up d2 relative flex min-w-0 flex-[1_1_400px] justify-center">
            <Medallion arabic="اقْرَأْ" label="Read" className="max-w-[480px]">
              <SmartLink
                href="/jummah-prayer/"
                className="bob absolute right-[-8px] bottom-[4%] min-w-[200px] rounded-[18px] bg-ivory/[0.96] px-5 py-[18px] text-ink shadow-[0_30px_60px_-20px_rgb(0_0_0/0.5)]"
              >
                <span className="block text-[0.6875rem] font-bold tracking-[0.18em] text-gold-700 uppercase">
                  This Friday · Jummah
                </span>
                <span className="mt-2.5 flex gap-5">
                  <span>
                    <span className="block font-display text-[1.75rem] leading-none font-bold">{jummah.khutba}</span>
                    <span className="text-xs text-muted">Khutba</span>
                  </span>
                  <span>
                    <span className="block font-display text-[1.75rem] leading-none font-bold">{jummah.jamaah}</span>
                    <span className="text-xs text-muted">Jamā’ah</span>
                  </span>
                </span>
                <span className="mt-2.5 block text-xs text-muted">Victoria Hall, Harrow</span>
              </SmartLink>
            </Medallion>
          </div>
        </Container>

        <ArchEdge />
      </section>

      {/* Eid prayer notice (hidden on the live site — see src/content/notices.ts) */}
      {eid.enabled ? (
        <Section labelledBy="eid-title" className="!pb-0">
          <Card className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 id="eid-title" className="text-4xl">
                {eid.title}
              </h2>
              <p className="mt-2 text-muted">{eid.date}</p>
              <p className="mt-1 font-display text-2xl font-semibold text-teal-900">{eid.time}</p>
              <Eyebrow className="mt-1">{eid.note}</Eyebrow>
            </div>
            <TextLink href={eid.location.href}>{eid.location.label}</TextLink>
          </Card>
        </Section>
      ) : null}

      {/* Subjects marquee */}
      <div className="overflow-hidden border-b border-line py-[26px]" aria-label="Subjects we teach" role="region">
        <div className="track flex w-max gap-12 font-display text-[1.875rem] whitespace-nowrap text-teal-900 italic">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex gap-12" aria-hidden={copy === 1 ? true : undefined}>
              {marquee.map((m) => (
                <span key={m} className="flex gap-12">
                  <span>{m}</span>
                  <span aria-hidden className="text-gold-400 not-italic">
                    ✦
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Madrasa subjects */}
      <section id="madrasa" aria-labelledby="madrasa-title">
        <Container className="pt-24 pb-20 sm:pt-[120px] sm:pb-[100px]">
          <div className="rv flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
            <div className="max-w-[640px]">
              <Eyebrow>Our Madrasa</Eyebrow>
              <h2 id="madrasa-title" className="mt-4 text-[clamp(2.5rem,5vw,4rem)] leading-[1.02]">
                A complete path, from the first letter to lifelong understanding.
              </h2>
            </div>
            <div className="max-w-[380px]">
              <p className="leading-[1.7] text-muted">Classes held at Harrow High School, Gayton Road, Harrow HA1 2JG.</p>
              <TextLink href="/madrasa/" className="mt-2">
                Learn more about our Madrasa
              </TextLink>
            </div>
          </div>
          <div className="mt-16">
            <SubjectGrid />
          </div>
        </Container>
      </section>

      {/* Adult class on-hold notice (hidden on the live site) */}
      {adultClassOnHold.enabled ? (
        <div role="status" className="bg-gold-100 py-8 text-center">
          <Container>
            <p className="font-display text-2xl font-semibold text-teal-900">{adultClassOnHold.lines.join(" ")}</p>
          </Container>
        </div>
      ) : null}

      {/* Community programmes bento */}
      <section id="programmes" aria-labelledby="programmes-title" className="bg-sand py-24 sm:py-[110px]">
        <Container>
          <SectionTitle id="programmes-title" center eyebrow="For the whole community" title="More than a madrasa." />

          <div className="mt-14 flex flex-wrap gap-[18px]">
            {/* Jummah feature */}
            <Card
              as="article"
              dark
              className="relative flex min-h-[520px] min-w-0 flex-[1_1_380px] flex-col overflow-hidden rounded-[28px] !px-9 !py-10"
            >
              <Rosette className="-top-40 -right-[200px] size-[520px] opacity-[0.18]" />
              <Eyebrow dark className="relative">
                Jamā’ah Prayer
              </Eyebrow>
              <h3 className="relative mt-[18px] text-5xl leading-[1.02] text-ivory">Join us for Jummah every Friday.</h3>
              <p className="relative mt-[18px] max-w-[400px] leading-[1.7] text-teal-100">
                The whole community is welcome for Friday prayers at Victoria Hall, Harrow HA1 6QT.
              </p>
              <dl className="relative mt-auto flex flex-wrap gap-3.5 pt-10">
                {[
                  [jummah.khutba, "Khutba"],
                  [jummah.jamaah, "Jamā’ah"],
                ].map(([time, label]) => (
                  <div key={label} className="flex flex-[1_1_120px] flex-col-reverse rounded-[18px] border border-gold-200/35 px-5 py-[18px]">
                    <dt className="mt-1.5 text-[0.8125rem] text-teal-100">{label}</dt>
                    <dd className="font-display text-[2.5rem] leading-none font-bold text-gold-200">{time}</dd>
                  </div>
                ))}
              </dl>
              <Button href="/jummah-prayer/" size="sm" srContext="about Jummah Prayer" className="relative mt-[22px] self-start">
                Learn more
              </Button>
            </Card>

            <div className="flex min-w-0 flex-[1.5_1_520px] flex-col gap-[18px]">
              <div className="flex flex-wrap gap-[18px]">
                <Card as="article" className="flex min-w-0 flex-[1_1_260px] flex-col gap-3.5 rounded-[28px] !px-8 !py-[34px]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Eyebrow className="tracking-[0.2em]">Adults Quran Class</Eyebrow>
                    <Badge>Tuesday evenings</Badge>
                  </div>
                  <h3 className="text-[2.125rem] leading-[1.05]">It’s never too late to begin.</h3>
                  <p className="text-[0.9375rem] leading-[1.7] text-muted">
                    Weekly classes for adults at every level — from complete beginners to those deepening their knowledge.
                  </p>
                  <TextLink href="/adults-quran-class/" srContext="about the Adults Quran Class" className="mt-auto">
                    Learn more
                  </TextLink>
                </Card>

                <Card as="article" className="flex min-w-0 flex-[1_1_260px] flex-col gap-3.5 rounded-[28px] !px-8 !py-[34px]">
                  <Eyebrow className="tracking-[0.2em]">Volunteering</Eyebrow>
                  <h3 className="text-[2.125rem] leading-[1.05]">Give one hour a week.</h3>
                  <p className="text-[0.9375rem] leading-[1.7] text-muted">
                    Help us set up the hall one hour before Jummah each week and share in the reward.
                  </p>
                  <TextLink href="/volunteering/" srContext="about Volunteering" className="mt-auto">
                    Read more
                  </TextLink>
                </Card>
              </div>

              <Card as="article" className="flex flex-wrap items-center gap-x-12 gap-y-5 rounded-[28px] !px-9 !py-[34px]">
                <div className="flex-[1_1_280px]">
                  <Eyebrow className="tracking-[0.2em]">Funeral Advice</Eyebrow>
                  <h3 className="mt-2.5 text-[2.125rem] leading-[1.05]">Guidance when you need it most.</h3>
                </div>
                <p className="flex-[2_1_380px] text-[0.9375rem] leading-[1.7] text-muted">
                  We help families with body preparation, transport and burial arrangements, which proceed once the
                  required burial documents are obtained.
                </p>
                <Button href="/funeral-advice/" variant="outline" size="sm" srContext="about Funeral Advice">
                  Read more
                </Button>
              </Card>
            </div>
          </div>
        </Container>
      </section>

      {/* Donate CTA */}
      <section id="donate" aria-labelledby="donate-title" className="px-0 py-24 sm:py-[110px]">
        <Container>
          <CtaPanel
            id="donate-title"
            eyebrow="Sadaqah Jariyah"
            title="Every letter they learn is a reward that keeps giving."
            actions={
              <>
                <Button href={donationHref} size="lg">
                  Donate now
                </Button>
                <Button href={registerHref} size="lg" variant="ghost">
                  Register Now
                </Button>
              </>
            }
            footnote={`Registered charity no. ${site.charityNumber}`}
          >
            <p>Your donation keeps classes, Jummah and community services running in Harrow.</p>
          </CtaPanel>
        </Container>
      </section>
    </>
  );
}

