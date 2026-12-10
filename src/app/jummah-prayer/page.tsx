import { Icon } from "@/components/icons";
import { JummahCountdown } from "@/components/interactive/jummah-countdown";
import { PageHero } from "@/components/page-hero";
import { CtaPanel, LocationCard } from "@/components/sections";
import { Button, Card, Container, Eyebrow, Rosette, Section, SectionTitle } from "@/components/ui";
import { jummah, places } from "@/content/programmes";
import { formatTime, getSlmccPrayerTimes } from "@/lib/prayer-times";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Jummah Prayer – Muallim Academy", path: "/jummah-prayer/" });

async function Timetable() {
  const today = await getSlmccPrayerTimes();
  if (!today) {
    return <p className="mt-10 text-center text-muted">Today’s prayer times are not available right now.</p>;
  }
  const t = today.times;
  const rows = [
    ["Fajr", t.fajr],
    ["Sunrise", t.sunrise],
    ["Dhuhr", t.dhuhr],
    ["Asr", t.asr],
    ["Maghrib", t.maghrib],
    ["Isha", t.isha],
  ];
  const dateLabel = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${today.date}T12:00:00Z`),
  );
  return (
    <div className="rv mx-auto mt-12 max-w-4xl">
      <p className="text-center text-sm text-muted">{dateLabel} · Harrow</p>
      <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
        {rows.map(([name, time]) => (
          <div key={name} className="flex flex-col-reverse bg-card px-5 py-6 text-center">
            <dt className="mt-1.5 text-xs font-bold tracking-[0.18em] text-gold-700 uppercase">{name}</dt>
            <dd className="font-display text-[1.75rem] font-semibold text-teal-900 tabular-nums">{formatTime(time)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function JummahPrayerPage() {
  return (
    <>
      <PageHero
        title="Jummah Prayer"
        eyebrow="Every Friday · Victoria Hall"
        arabic="الجمعة"
        arabicLabel="Friday"
        intro="We are pleased to invite the entire community to join us for Jummah prayers at Victoria Hall in Harrow."
        actions={
          <>
            <Button href="#directions" arrow>
              Get directions
            </Button>
            <Button href="/volunteering/" variant="ghost">
              Volunteer with us
            </Button>
          </>
        }
      />

      <Section labelledBy="times">
        <SectionTitle id="times" center eyebrow="Jamā’ah Prayer" title="Friday prayer times." />
        <div className="mx-auto mt-14 grid max-w-5xl gap-[18px] lg:grid-cols-[1fr_1fr_1.15fr]">
          {[
            [jummah.khutba, "Khutba"],
            [jummah.jamaah, "Jamā’ah"],
          ].map(([time, label]) => (
            <Card key={label} className="flex flex-col justify-between rounded-[28px] !p-8">
              <Eyebrow>{label}</Eyebrow>
              <p className="mt-8 font-display text-[clamp(4rem,9vw,6rem)] leading-none font-bold text-teal-900">
                {time}
                <span className="ml-2 align-top font-sans text-base font-semibold text-gold-700">PM</span>
              </p>
            </Card>
          ))}
          <div className="rv relative overflow-hidden rounded-[28px] bg-teal-900 p-2 text-ivory">
            <Rosette className="-top-32 -right-40 size-[420px] opacity-[0.16]" />
            <div className="relative">
              <JummahCountdown khutba={jummah.khutba} />
            </div>
          </div>
        </div>
      </Section>

      <Section tone="sand" labelledBy="facilities">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <SectionTitle
            id="facilities"
            eyebrow="Facilities"
            title="For both brothers and sisters."
            intro="We have facilities for both men and women, so come and join us every Friday."
          />
          <ul className="grid gap-[18px] sm:grid-cols-2">
            {[
              { icon: "users" as const, title: "Brothers", text: "Join the congregation for the khutba and Jamā’ah." },
              { icon: "users" as const, title: "Sisters", text: "Facilities for sisters, so the whole family can attend." },
            ].map((f) => (
              <Card as="li" key={f.title}>
                <span className="grid size-12 place-items-center rounded-full border border-gold-400/70 text-gold-700">
                  <Icon name={f.icon} className="size-6" />
                </span>
                <h3 className="mt-6 text-[2rem]">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{f.text}</p>
              </Card>
            ))}
          </ul>
        </div>
      </Section>

      <Section labelledBy="directions-title" id="directions">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.3fr]">
          <SectionTitle
            id="directions-title"
            eyebrow="Location & directions"
            title="Victoria Hall, Harrow HA1 6QT"
            intro={places.victoriaHall.entrance}
          />
          <LocationCard
            heading="Victoria Hall"
            lines={places.victoriaHall.lines}
            map={places.victoriaHall.map}
          />
        </div>
      </Section>

      <Section tone="sand" labelledBy="today">
        <SectionTitle id="today" center eyebrow="Today in Harrow" title="Daily prayer timetable." />
        <Timetable />
      </Section>

      <section aria-labelledby="volunteer" className="py-20 sm:py-28">
        <Container>
          <CtaPanel
            id="volunteer"
            eyebrow="Volunteering"
            title="Help set up one hour before Jummah."
            actions={
              <Button href="/volunteering/" size="lg" arrow>
                Become a volunteer
              </Button>
            }
          >
            <p>Your assistance in preparing the space ensures our congregants can gather in a welcoming and organised environment.</p>
          </CtaPanel>
        </Container>
      </section>
    </>
  );
}
