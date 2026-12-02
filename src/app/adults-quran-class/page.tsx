import { ButtonLink, Card, Fact, Illustration, Lines, MapEmbed, Ornament, PageHeader, Section } from "@/components/ui";
import { images } from "@/content/images";
import { notices } from "@/content/notices";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Adults Quran Class – Muallim Academy", path: "/adults-quran-class/" });

const VICTORIA_HALL_MAP =
  "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d9916.914593027377!2d-0.3313641!3d51.5823727!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487613ed4bc5c5fd%3A0xf5e3f029f80cbbb1!2sJummah%20Prayer%20in%20Harrow%20-%20Muallim%20Academy!5e0!3m2!1sen!2s!4v1718964108653!5m2!1sen!2s";

const sessions = [
  {
    title: "Absolute Beginners",
    text: "This session is designed for those new to Quran reading or who cannot read Arabic. We will start from the basics, including learning the Arabic alphabet and simple words. You don’t need any prior knowledge.",
    time: "07:45 PM - 08:00 PM",
    location: ["Victoria Hall, 1-3 St Johns Rd,", "Harrow, Middlesex,", "HA1 6QT"],
  },
  {
    title: "Intermediate Learners",
    text: "This session is for individuals who have a basic understanding of Quran reading and wish to improve and widen their skills. We will focus on enhancing reading fluency, pronunciation, and comprehension.",
    time: "08:00 PM - 09:00 PM",
    location: ["Victoria Hall,", "1-3 St Johns Rd,", "Harrow, Middlesex,", "HA1 6QT"],
  },
];

export default function AdultsQuranClassPage() {
  const onHold = notices.adultClassOnHold;
  return (
    <>
      <PageHeader title="Adults Quran Class" />

      {onHold.enabled ? (
        <div role="status" className="bg-gold-100 py-6 text-center">
          <h2 className="px-5 text-xl font-semibold">{onHold.lines.join(" ")}</h2>
        </div>
      ) : null}

      <Section tone="ivory" labelledBy="brothers-only">
        <div className="mx-auto max-w-3xl text-center">
          <Ornament className="mx-auto mb-5" />
          <h2 id="brothers-only" className="text-3xl font-semibold tracking-tight sm:text-4xl">
            ADULTS QURAN CLASS (BROTHERS ONLY)
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-stone">
            We invite you to our weekly Quran classes for brothers only at Victoria Hall in Harrow. Whether you are an
            absolute beginner or have some prior knowledge, our classes are designed to cater to your needs and help you
            on your journey of understanding and reciting the Quran.
          </p>
          <div className="mt-8">
            <ButtonLink href="/adult-quran-class/" variant="gold">
              Apply Now
            </ButtonLink>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {sessions.map((s) => (
            <Card key={s.title} className="flex flex-col">
              <h2 className="text-2xl font-semibold">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-stone">{s.text}</p>
              <div className="mt-6 grid gap-5 border-t border-pine-100 pt-6">
                <Fact icon="calendar" label="DAY">
                  Every Tuesday
                </Fact>
                <Fact icon="clock" label="TIME">
                  {s.time}
                </Fact>
                <Fact icon="pin" label="LOCATION">
                  <Lines lines={s.location} />
                </Fact>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-8 grid gap-4 rounded-[var(--radius-card)] bg-pine-50 p-6 text-center text-pine-900 sm:p-8">
          <p className="text-lg font-semibold">
            The cost for this Quran class is free and open to brothers of all levels, including beginners.
          </p>
          <p className="text-stone">
            The main entrance is located next to St John Baptist Church, Sheepcote Rd, Harrow, HA1 2JE
          </p>
        </div>
      </Section>

      <Section tone="sand" labelledBy="adults-about">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <Ornament className="mb-5" />
            <h2 id="adults-about" className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Adults Quran Class
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-stone">
              Are you an adult looking to improve your knowledge of the Quran? If so join us every Tuesday evening for
              our Quran classes tailored specifically for adults. It’s never too late to embark on a journey of learning
              and spiritual enrichment. Whether you’re a beginner seeking to develop a foundational understanding or
              someone looking to deepen your existing knowledge, our classes are open to individuals of all levels.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={site.phone.href} variant="pine" icon="phone">
                Call US
              </ButtonLink>
              <ButtonLink href={site.whatsapp.href} variant="outline" icon="whatsapp">
                Whatsapp us
              </ButtonLink>
            </div>
          </div>
          <Illustration image={images.adultsQuranClass} sizes="(min-width: 1024px) 560px, 100vw" />
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-2">
          <figure className="space-y-5">
            <Illustration image={images.adultsQuranLantern} sizes="(min-width: 768px) 50vw, 100vw" />
            <p className="leading-relaxed text-stone">
              Best of all, there’s no cost involved; our sole intention is to extend a helping hand to our community
              members in their quest for Quranic knowledge and understanding. Our welcoming environment and experienced
              teachers ensure that each participant feels supported and empowered on their path towards a greater
              connection with the Quran. Come join us as we come together to explore the timeless wisdom of the Quran
              and strengthen our bonds as a community.
            </p>
          </figure>
          <figure className="space-y-5">
            <Illustration image={images.quran} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[3/2]" />
            <p className="leading-relaxed text-stone">
              Moreover, attending weekly Quran classes can also help you stay motivated and focused on your religious
              studies. It’s also a great way to stay connected with your faith and your community. Whether you want to
              start with reading the Quran, looking to improve your Tajweed or become more fluent, our Quran class is
              open to all levels, from beginners to advanced. So, don’t wait any longer – take the first step and join
              our Quran class today! If you would like to attend, please fill out the following form by clicking on the
              button below.
            </p>
          </figure>
        </div>
        <div className="mt-10 text-center">
          <ButtonLink href="/adult-quran-class/" variant="gold">
            Apply Now
          </ButtonLink>
        </div>
      </Section>

      <Section tone="sand" className="!pt-0 sm:!pt-0">
        <MapEmbed src={VICTORIA_HALL_MAP} title="Map showing Victoria Hall, Harrow" />
      </Section>
    </>
  );
}
