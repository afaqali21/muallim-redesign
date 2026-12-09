import { JotformEmbed } from "@/components/forms/jotform-embed";
import { PageHero } from "@/components/page-hero";
import { FeesTable, TermTimeline } from "@/components/sections";
import { Container, Eyebrow, TextLink } from "@/components/ui";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Register Now – Muallim Academy", path: "/register-now/" });

export default function RegisterNowPage() {
  return (
    <>
      <PageHero
        title="Register Now"
        eyebrow="Madrasa · children aged 5–15"
        arabic="العلم"
        arabicLabel="Knowledge"
        intro="Request a place for your child at our Madrasa. Fill in the form below and we will be in touch."
      />

      <section aria-label="Registration" className="py-20 sm:py-28">
        <Container className="grid items-start gap-[18px] lg:grid-cols-[1.5fr_1fr]">
          {/* Same Jotform as the live site ("Request to register"). */}
          <div className="overflow-hidden rounded-[28px] border border-line bg-card p-2 sm:p-4">
            <JotformEmbed formId="230223630764045" title="Request to register" initialHeight={620} />
          </div>

          <aside aria-label="Fees and term dates" className="grid gap-[18px] lg:sticky lg:top-6">
            <div className="rounded-[28px] border border-line bg-card p-6 sm:p-7">
              <Eyebrow>Fees</Eyebrow>
              <h2 className="mt-2 text-[2rem]">Per term &amp; per year</h2>
              <div className="mt-5">
                <FeesTable compact />
              </div>
            </div>
            <div className="rounded-[28px] border border-line bg-card p-6 sm:p-7">
              <Eyebrow>Term dates</Eyebrow>
              <h2 className="mt-2 mb-6 text-[2rem]">When terms begin</h2>
              <TermTimeline compact />
            </div>
            <div className="rounded-[28px] bg-teal-900 p-6 text-teal-100 sm:p-7">
              <Eyebrow dark>Adults Quran Class</Eyebrow>
              <p className="mt-2 leading-relaxed">Registering for the free Tuesday class for brothers? Use the adult application form.</p>
              <TextLink href="/adult-quran-class/" className="mt-2 !text-gold-200 hover:!text-[#fff3cf]">
                Apply for the Adults Quran Class
              </TextLink>
              <p className="mt-4 border-t border-gold-200/20 pt-4 text-sm">
                Questions? Call{" "}
                <a href={site.phone.href} className="font-semibold text-ivory underline-offset-4 hover:underline">
                  {site.phone.label}
                </a>
              </p>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
