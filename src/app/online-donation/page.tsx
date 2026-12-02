import Image from "next/image";
import { Icon } from "@/components/icons";
import { Card, Illustration, Ornament, PageHeader, Section, SmartLink } from "@/components/ui";
import { images } from "@/content/images";
import { notices } from "@/content/notices";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Online Donation – Muallim Academy", path: "/online-donation/" });

/** The live "Donate Now / Click here" button (/feepayment) forwards to this SumUp page. */
const SUMUP_URL = "https://pay.sumup.com/r/s/QQZUCDC7";

/** Same MyDona donation widget as the live site. */
const MYDONA_URL = "https://donate.mydona.com/muallim-academy";

export default function OnlineDonationPage() {
  const quote = notices.donationQuote;
  return (
    <>
      <PageHeader title="Online Donation" />

      <Section tone="ivory" labelledBy="online-donation">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <Ornament className="mb-5" />
            <h2 id="online-donation" className="text-3xl font-semibold tracking-tight sm:text-4xl">
              ONLINE DONATION
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-stone">
              Welcome to our donation page, where your generosity can help us continue providing essential services to
              our local community. At Muallim Academy, we are committed to serving the needs of individuals and
              families, regardless of background or circumstance.
            </p>
            <Illustration image={images.donation} className="mt-8 hidden lg:block" sizes="(min-width: 1024px) 480px, 0px" />
          </div>
          <Card className="overflow-hidden border-gold-300 p-2 sm:p-3">
            <iframe
              src={MYDONA_URL}
              title="Donate to Muallim Academy online"
              width="100%"
              height={560}
              className="block h-[640px] w-full rounded-2xl border-0 sm:h-[560px]"
              allow="payment"
            />
          </Card>
        </div>
      </Section>

      <Section tone="sand" labelledBy="other-ways">
        <div className="text-center">
          <Ornament className="mx-auto mb-5" />
          <h2 id="other-ways" className="text-3xl font-semibold tracking-tight sm:text-4xl">
            OTHERS WAYS TO DONATE
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <Card className="flex flex-col">
            <Image
              src={images.bankTransfer.src}
              alt={images.bankTransfer.alt}
              width={images.bankTransfer.width}
              height={images.bankTransfer.height}
              sizes="96px"
              className="size-24 rounded-2xl"
            />
            <h3 className="mt-5 font-sans text-sm font-bold tracking-[0.16em] text-gold-700">BANK TRANSFER</h3>
            <dl className="mt-3 grid gap-1 text-pine-900">
              <div>
                <dt className="sr-only">Account name</dt>
                <dd className="font-display text-xl font-semibold">Muallim Academy</dd>
              </div>
              <div>
                <dt className="sr-only">Bank</dt>
                <dd>Metro Bank</dd>
              </div>
              <div className="mt-2 font-medium tabular-nums">
                <dt className="inline">Account No : </dt>
                <dd className="inline">16458268</dd>
              </div>
              <div className="font-medium tabular-nums">
                <dt className="inline">Sort code : </dt>
                <dd className="inline">23-05-80</dd>
              </div>
            </dl>
          </Card>

          <SmartLink
            href="https://www.justgiving.com/muallimacademy"
            className="group flex flex-col rounded-[var(--radius-card)] border border-pine-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-pine-900/10 sm:p-8"
          >
            <Image
              src={images.justGiving.src}
              alt=""
              width={images.justGiving.width}
              height={images.justGiving.height}
              sizes="96px"
              className="size-24 rounded-2xl"
            />
            <h3 className="mt-5 flex items-center gap-2 text-2xl font-semibold">
              Just Giving
              <Icon name="external" className="size-5 text-gold-600 transition group-hover:translate-x-0.5" />
            </h3>
          </SmartLink>

          <Card className="flex flex-col">
            <Image
              src={images.cardPayments.src}
              alt={images.cardPayments.alt}
              width={images.cardPayments.width}
              height={images.cardPayments.height}
              sizes="96px"
              className="size-24 rounded-2xl"
            />
            <SmartLink
              href={SUMUP_URL}
              className="mt-5 inline-flex w-fit flex-col rounded-2xl bg-pine-800 px-6 py-3 text-ivory transition-colors hover:bg-pine-700"
            >
              <span className="font-display text-xl font-semibold">Donate Now</span>
              <span className="text-sm text-gold-200">Click here</span>
            </SmartLink>
          </Card>
        </div>

        <div className="mx-auto mt-14 max-w-3xl space-y-5 text-center text-lg leading-relaxed text-stone">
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

        {quote.enabled ? (
          <figure className="mx-auto mt-14 max-w-3xl rounded-[var(--radius-card)] bg-pine-900 p-8 text-center text-ivory sm:p-12">
            <Icon name="quote" className="mx-auto size-8 text-gold-300" />
            <blockquote className="mt-4 font-display text-xl leading-relaxed sm:text-2xl">
              <p>“ {quote.text} ”</p>
            </blockquote>
            <figcaption className="mt-5 font-semibold text-gold-200">{quote.source}</figcaption>
          </figure>
        ) : null}
      </Section>
    </>
  );
}
