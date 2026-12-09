import { PageHero } from "@/components/page-hero";
import { CtaPanel, FactStrip, FeesTable, LocationCard, SubjectGrid, TermTimeline } from "@/components/sections";
import { Button, Container, Section, SectionTitle } from "@/components/ui";
import { madrasa, places } from "@/content/programmes";
import { registerHref, site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Madrasa – Muallim Academy", path: "/madrasa/" });

const CALL = "tel:02084270020";

function Actions({ dark }: { dark?: boolean }) {
  return (
    <>
      <Button href={registerHref} arrow>
        Register Now
      </Button>
      <Button href={CALL} variant={dark ? "ghost" : "outline"} icon="phone">
        Call us
      </Button>
      <Button href={site.whatsapp.href} variant={dark ? "ghost" : "outline"} icon="whatsapp">
        WhatsApp us
      </Button>
    </>
  );
}

export default function MadrasaPage() {
  return (
    <>
      <PageHero
        title="Madrasa"
        eyebrow="What do we teach?"
        arabic="مدرسة"
        arabicLabel="Madrasa"
        intro="At our institution, we pride ourselves on having experienced teachers who bring experience and expertise to the classroom. We offer a comprehensive curriculum that encompasses a range of essential subjects tailored to nurture spiritual growth."
        actions={<Actions dark />}
      />

      <section aria-label="Key facts" className="relative z-10 -mt-6 sm:-mt-10">
        <Container>
          <FactStrip
            items={[
              { icon: "users", label: "Who", value: madrasa.ages },
              { icon: "calendar", label: "Days", value: madrasa.days },
              { icon: "clock", label: "Time", value: madrasa.time },
              { icon: "pin", label: "Where", value: madrasa.place },
            ]}
          />
        </Container>
      </section>

      <Section labelledBy="subjects">
        <SectionTitle
          id="subjects"
          eyebrow="Our subjects"
          title="Five subjects, one complete path."
          intro="Our dedicated educators are proficient in guiding students through the intricate teachings of Qiadah, Quran, Tajweed, Arabic, and Islamic Studies."
        />
        <div className="mt-14">
          <SubjectGrid />
        </div>
      </Section>

      <Section tone="sand" labelledBy="programme">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <SectionTitle
            id="programme"
            eyebrow="Weekdays & weekend"
            title="A madrasa programme beyond memorisation."
            intro={
              <p>
                Within Islamic Studies, our curriculum extends beyond mere memorisation to delve into the profound
                understanding of Seerah, Fiqh, and Aqeedah, fostering a holistic grasp of Islamic principles. Whether
                you’re a prospective parent seeking a nurturing environment for your child’s educational journey or a
                student eager to embark on a path of knowledge and faith, our institution stands ready to provide a
                supportive and enriching experience.
              </p>
            }
          />
          <div className="rv grid gap-8">
            <div>
              <h3 className="text-3xl">Fees</h3>
              <p className="mt-1 text-sm text-muted">Three terms a year.</p>
              <div className="mt-5">
                <FeesTable />
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section labelledBy="term-dates">
        <SectionTitle id="term-dates" center eyebrow="Term dates" title="When each term begins." />
        <div className="rv mx-auto mt-14 max-w-4xl">
          <TermTimeline />
        </div>
      </Section>

      <Section tone="sand" labelledBy="madrasa-location">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.3fr]">
          <SectionTitle
            id="madrasa-location"
            eyebrow="Location"
            title="Harrow High School"
            intro="Classes are held at Harrow High School, Gayton Road, Harrow HA1 2JG."
          />
          <LocationCard
            heading="Madrasa location"
            lines={places.harrowHigh.lines}
            map={places.harrowHigh.map}
          />
        </div>
      </Section>

      <section aria-labelledby="madrasa-cta" className="py-20 sm:py-28">
        <Container>
          <CtaPanel id="madrasa-cta" eyebrow="Places for boys & girls aged 5–15" title="Begin your child’s journey with us." actions={<Actions dark />}>
            <p>Register online, or call or message us on WhatsApp and we’ll answer your questions.</p>
          </CtaPanel>
        </Container>
      </section>
    </>
  );
}
