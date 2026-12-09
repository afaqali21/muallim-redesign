import { Icon, type IconName } from "@/components/icons";
import { CopyButton } from "@/components/interactive/copy-button";
import { PageHero } from "@/components/page-hero";
import { Card, Container, Eyebrow, Section, SectionTitle, SmartLink } from "@/components/ui";
import { notices } from "@/content/notices";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Online Donation – Muallim Academy", path: "/online-donation/" });

/** The live "Donate Now / Click here" button (/feepayment) forwards to this SumUp page. */
const SUMUP_URL = "https://pay.sumup.com/r/s/QQZUCDC7";
/** Same MyDona donation widget as the live site. */
const MYDONA_URL = "https://donate.mydona.com/muallim-academy";
const JUSTGIVING_URL = "https://www.justgiving.com/muallimacademy";

const bank = [
  { label: "Account name", value: "Muallim Academy" },
  { label: "Bank", value: "Metro Bank" },
  { label: "Account no.", value: "16458268", copy: true },
  { label: "Sort code", value: "23-05-80", copy: true },
];

const impact: { icon: IconName; title: string }[] = [
  { icon: "rows", title: "Weekly Jummah prayers" },
  { icon: "bookOpen", title: "Free adult Quran classes" },
  { icon: "lantern", title: "Spiritual programmes" },
  { icon: "heart", title: "Meals for homeless people" },
  { icon: "letters", title: "Education for young people" },
  { icon: "users", title: "Community events" },
];

export default function OnlineDonationPage() {
  const quote = notices.donationQuote;
  return (
    <>
      <PageHero
        title="Online Donation"
        eyebrow={`Registered charity no. ${site.charityNumber}`}
        arabic="صدقة"
        arabicLabel="Sadaqah"
        intro="Welcome to our donation page, where your generosity can help us continue providing essential services to our local community. At Muallim Academy, we are committed to serving the needs of individuals and families, regardless of background or circumstance."
      />

      <Section labelledBy="give">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <SectionTitle
              id="give"
              eyebrow="Sadaqah Jariyah"
              title="Give online in a few moments."
              intro="Give securely through the donation form."
            />
            <div className="rv mt-10 rounded-[28px] bg-teal-900 p-7 text-ivory">
              <Eyebrow dark>Registered charity</Eyebrow>
              <p className="mt-2 font-display text-[3rem] leading-none font-bold text-gold-200 tabular-nums">{site.charityNumber}</p>
              <p className="mt-3 text-sm text-teal-100">Muallim Academy is a registered charity in England &amp; Wales.</p>
            </div>
          </div>
          <div className="overflow-hidden rounded-[28px] border border-gold-400/60 bg-card p-2 sm:p-3">
            <iframe
              src={MYDONA_URL}
              title="Donate to Muallim Academy online"
              width="100%"
              height={560}
              className="block h-[640px] w-full rounded-[22px] border-0 sm:h-[560px]"
              allow="payment"
            />
          </div>
        </div>
      </Section>

      <Section tone="sand" labelledBy="other-ways">
        <SectionTitle id="other-ways" center eyebrow="Other ways to donate" title="Bank transfer, JustGiving or card." />
        <div className="mt-14 grid gap-[18px] lg:grid-cols-3">
          <Card as="article" className="flex flex-col rounded-[28px]">
            <span className="grid size-12 place-items-center rounded-full border border-gold-400/70 text-gold-700">
              <Icon name="bank" className="size-6" />
            </span>
            <h3 className="mt-6 text-[2rem]">Bank transfer</h3>
            <ul className="mt-4 divide-y divide-line">
              {bank.map((b) => (
                <li key={b.label} className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="text-xs font-bold tracking-[0.16em] text-gold-700 uppercase">{b.label}</p>
                    <p className="mt-0.5 font-semibold text-teal-900 tabular-nums">{b.value}</p>
                  </div>
                  {b.copy ? <CopyButton value={b.value} label={b.label} /> : null}
                </li>
              ))}
            </ul>
          </Card>

          <Card as="article" className="flex flex-col rounded-[28px]">
            <span className="grid size-12 place-items-center rounded-full border border-gold-400/70 text-gold-700">
              <Icon name="gift" className="size-6" />
            </span>
            <h3 className="mt-6 text-[2rem]">JustGiving</h3>
            <p className="mt-2 leading-relaxed text-muted">Give through our JustGiving page.</p>
            <SmartLink
              href={JUSTGIVING_URL}
              className="btn mt-auto inline-flex min-h-12 w-fit items-center gap-2 rounded-full border border-teal-900 px-6 font-bold text-teal-900 hover:bg-teal-900 hover:text-ivory"
            >
              Open JustGiving <Icon name="external" className="size-4" />
            </SmartLink>
          </Card>

          <Card as="article" dark className="flex flex-col rounded-[28px]">
            <span className="grid size-12 place-items-center rounded-full border border-gold-200/40 text-gold-200">
              <Icon name="card" className="size-6" />
            </span>
            <h3 className="mt-6 text-[2rem] text-ivory">Card payments</h3>
            <p className="mt-2 leading-relaxed text-teal-100">Visa, Mastercard, Maestro, Google Pay and Apple Pay, via SumUp.</p>
            <SmartLink
              href={SUMUP_URL}
              className="btn gold mt-8 inline-flex min-h-12 w-fit items-center gap-2 rounded-full px-6 font-bold text-ink"
            >
              Donate Now <Icon name="external" className="size-4" />
            </SmartLink>
          </Card>
        </div>
      </Section>

      <Section labelledBy="impact">
        <SectionTitle
          id="impact"
          center
          eyebrow="Your impact"
          title="What your donation makes possible."
          intro="Your contributions directly impact the lives of those we serve."
        />
        <ul className="mt-14 grid grid-cols-2 gap-[18px] lg:grid-cols-3">
          {impact.map((i) => (
            <Card as="li" key={i.title} className="flex flex-col items-start gap-5 !p-6 sm:flex-row sm:items-center sm:!p-7">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-teal-900 text-gold-200">
                <Icon name={i.icon} className="size-6" />
              </span>
              <h3 className="text-[1.5rem] leading-tight sm:text-[1.75rem]">{i.title}</h3>
            </Card>
          ))}
        </ul>
        <div className="rv mx-auto mt-14 max-w-3xl space-y-5 text-center text-[1.0625rem] leading-[1.7] text-muted">
          <p>
            Your donations enable us to offer a wide range of services, including weekly Jummah prayers, free adult Quran
            classes and spiritual programmes. From providing meals to the homeless and offering educational opportunities
            to the youth, to organizing community events that promote unity and understanding, your contributions
            directly impact the lives of those we serve.
          </p>
          <p>
            By donating today, you become a vital part of our efforts to foster compassion, empower individuals, and
            strengthen the bonds of our community. Together, we can make a difference and create a brighter future for
            all. Thank you for your support!
          </p>
        </div>
      </Section>

      {quote.enabled ? (
        <section className="pb-20 sm:pb-28">
          <Container>
            <figure className="mx-auto max-w-3xl rounded-[36px] bg-panel p-10 text-center text-ivory sm:p-14">
              <Icon name="quote" className="mx-auto size-8 text-gold-200" />
              <blockquote className="mt-4 font-display text-2xl leading-relaxed">
                <p>“ {quote.text} ”</p>
              </blockquote>
              <figcaption className="mt-5 font-semibold text-gold-200">{quote.source}</figcaption>
            </figure>
          </Container>
        </section>
      ) : null}
    </>
  );
}
