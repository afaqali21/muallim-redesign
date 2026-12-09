import { Icon, type IconName } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { CtaPanel, LocationCard } from "@/components/sections";
import { Badge, Button, Card, Container, Eyebrow, Fact, Section, SectionTitle } from "@/components/ui";
import { notices } from "@/content/notices";
import { adultSessions, places } from "@/content/programmes";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Adults Quran Class – Muallim Academy", path: "/adults-quran-class/" });

/** Existing application page with the adult-class Jotform. */
const APPLY = "/adult-quran-class/";

const learn: { icon: IconName; title: string; text: string }[] = [
  { icon: "letters", title: "Reading", text: "Start from the Arabic alphabet and simple words, or build on what you already know." },
  { icon: "waves", title: "Tajweed", text: "The rules of correct, beautiful recitation, taught patiently and practised each week." },
  { icon: "bookOpen", title: "Fluency", text: "Read with growing confidence, clearer pronunciation and better understanding." },
];

function Actions({ dark }: { dark?: boolean }) {
  return (
    <>
      <Button href={APPLY} arrow>
        Apply Now
      </Button>
      <Button href={site.phone.href} variant={dark ? "ghost" : "outline"} icon="phone">
        Call us
      </Button>
      <Button href={site.whatsapp.href} variant={dark ? "ghost" : "outline"} icon="whatsapp">
        WhatsApp us
      </Button>
    </>
  );
}

export default function AdultsQuranClassPage() {
  const onHold = notices.adultClassOnHold;
  return (
    <>
      <PageHero
        title="Adults Quran Class"
        eyebrow="Every Tuesday · Victoria Hall"
        arabic="القرآن"
        arabicLabel="The Quran"
        badges={
          <>
            <Badge tone="gold">Brothers only</Badge>
            <Badge tone="ghost">Free</Badge>
          </>
        }
        intro="We invite you to our weekly Quran classes for brothers only at Victoria Hall in Harrow. Whether you are an absolute beginner or have some prior knowledge, our classes are designed to cater to your needs and help you on your journey of understanding and reciting the Quran."
        actions={<Actions dark />}
      />

      {onHold.enabled ? (
        <div role="status" className="bg-gold-100 py-6 text-center">
          <p className="px-6 font-display text-2xl font-semibold text-teal-900">{onHold.lines.join(" ")}</p>
        </div>
      ) : null}

      <Section labelledBy="about">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <SectionTitle id="about" eyebrow="It’s never too late" title="Learn the Quran, at your own pace." />
          <div className="rv space-y-5 text-[1.0625rem] leading-[1.7] text-muted">
            <p>
              Are you an adult looking to improve your knowledge of the Quran? If so join us every Tuesday evening for our
              Quran classes tailored specifically for adults. It’s never too late to embark on a journey of learning and
              spiritual enrichment. Whether you’re a beginner seeking to develop a foundational understanding or someone
              looking to deepen your existing knowledge, our classes are open to individuals of all levels.
            </p>
            <p>
              Best of all, there’s no cost involved; our sole intention is to extend a helping hand to our community
              members in their quest for Quranic knowledge and understanding. Our welcoming environment and experienced
              teachers ensure that each participant feels supported and empowered on their path towards a greater
              connection with the Quran.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="sand" labelledBy="levels">
        <SectionTitle id="levels" center eyebrow="Two levels" title="Choose the class that fits you." />
        <ul className="mt-14 grid gap-[18px] md:grid-cols-2">
          {adultSessions.map((s, i) => (
            <Card as="li" key={s.title} dark={i === 1} className="flex flex-col rounded-[28px] !p-8 sm:!p-10">
              <div className="flex items-center justify-between gap-3">
                <Eyebrow dark={i === 1}>Level {i + 1}</Eyebrow>
                <Badge tone={i === 1 ? "gold" : "teal"}>Free</Badge>
              </div>
              <h3 className={`mt-4 text-[2.5rem] leading-[1.05] ${i === 1 ? "text-ivory" : ""}`}>{s.title}</h3>
              <p className={`mt-4 mb-8 leading-[1.7] ${i === 1 ? "text-teal-100" : "text-muted"}`}>{s.text}</p>
              <div className={`mt-auto grid gap-5 border-t pt-7 sm:grid-cols-2 ${i === 1 ? "border-gold-200/20" : "border-line"}`}>
                <Fact icon="calendar" label="Day" dark={i === 1}>
                  Every Tuesday
                </Fact>
                <Fact icon="clock" label="Time" dark={i === 1}>
                  {s.time}
                </Fact>
              </div>
            </Card>
          ))}
        </ul>
      </Section>

      <Section labelledBy="learn">
        <SectionTitle
          id="learn"
          eyebrow="What you’ll learn"
          title="Reading, Tajweed and fluency."
          intro="Whether you want to start with reading the Quran, looking to improve your Tajweed or become more fluent, our Quran class is open to all levels, from beginners to advanced."
        />
        <ul className="mt-14 grid gap-[18px] md:grid-cols-3">
          {learn.map((l) => (
            <Card as="li" key={l.title}>
              <span className="grid size-12 place-items-center rounded-full border border-gold-400/70 text-gold-700">
                <Icon name={l.icon} className="size-6" />
              </span>
              <h3 className="mt-6 text-[2rem]">{l.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{l.text}</p>
            </Card>
          ))}
        </ul>
      </Section>

      <Section tone="sand" labelledBy="where">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.3fr]">
          <SectionTitle
            id="where"
            eyebrow="Location"
            title="Victoria Hall, Harrow"
            intro="The cost for this Quran class is free and open to brothers of all levels, including beginners."
          />
          <LocationCard
            heading="Victoria Hall"
            lines={places.victoriaHall.lines}
            note={places.victoriaHall.entrance}
            map={places.victoriaHall.map}
          />
        </div>
      </Section>

      <section aria-labelledby="apply" className="py-20 sm:py-28">
        <Container>
          <CtaPanel id="apply" eyebrow="Brothers only · Free" title="Take the first step today." actions={<Actions dark />}>
            <p>So, don’t wait any longer – take the first step and join our Quran class today!</p>
          </CtaPanel>
        </Container>
      </section>
    </>
  );
}
