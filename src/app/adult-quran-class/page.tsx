import { JotformEmbed } from "@/components/forms/jotform-embed";
import { PageHero } from "@/components/page-hero";
import { Badge, Container, Eyebrow, Fact, Lines } from "@/components/ui";
import { adultSessions, places } from "@/content/programmes";
import { pageMetadata } from "@/lib/seo";

/**
 * Not in the main navigation: this is the live application page that the
 * "Apply Now" buttons on /adults-quran-class/ link to.
 */
export const metadata = pageMetadata({ title: "Adult Quran Class – Muallim Academy", path: "/adult-quran-class/" });

export default function AdultQuranClassApplicationPage() {
  return (
    <>
      <PageHero
        title="Adult Quran Class"
        crumb="Apply"
        eyebrow="Application"
        arabic="القرآن"
        arabicLabel="The Quran"
        badges={
          <>
            <Badge tone="gold">Brothers only</Badge>
            <Badge tone="ghost">Free</Badge>
          </>
        }
        intro="If you would like to attend, please fill out the form below."
      />

      <section aria-label="Application" className="py-20 sm:py-28">
        <Container className="grid items-start gap-[18px] lg:grid-cols-[1.5fr_1fr]">
          {/* Same Jotform as the live site ("Adults Quran Class – Every Tuesdays at 8 pm"). */}
          <div className="overflow-hidden rounded-[28px] border border-line bg-card p-2 sm:p-4">
            <JotformEmbed formId="231153873400347" title="Adults Quran Class application" initialHeight={1900} />
          </div>

          <aside aria-label="Class details" className="grid gap-[18px] lg:sticky lg:top-6">
            {adultSessions.map((s) => (
              <div key={s.title} className="rounded-[28px] border border-line bg-card p-6 sm:p-7">
                <Eyebrow>Every Tuesday</Eyebrow>
                <h2 className="mt-2 text-[2rem]">{s.title}</h2>
                <p className="mt-1 font-display text-2xl font-semibold text-gold-700">{s.time}</p>
              </div>
            ))}
            <div className="rounded-[28px] bg-teal-900 p-6 sm:p-7">
              <Fact icon="pin" label="Location" dark>
                <Lines lines={places.victoriaHall.lines} />
              </Fact>
              <p className="mt-4 border-t border-gold-200/20 pt-4 text-sm leading-relaxed text-teal-100">
                {places.victoriaHall.entrance}
              </p>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
