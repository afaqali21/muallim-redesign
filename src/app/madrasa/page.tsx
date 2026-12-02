import Image from "next/image";
import { ButtonLink, Fact, Illustration, Lines, MapEmbed, Ornament, PageHeader, Section } from "@/components/ui";
import { images } from "@/content/images";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Madrasa – Muallim Academy", path: "/madrasa/" });

const subjects = [
  { label: "QAIDAH", image: images.qaida },
  { label: "QURAN", image: images.quran },
  { label: "TAJWEED", image: images.tajweed },
  { label: "ARABIC", image: images.arabic },
  { label: "ISLAMIC STUDIES", image: images.islamicStudies },
];

const terms = ["Term 1 (4th Sep)", "Term 2 (8th Jan)", "Term 3 (15th Apr)"];
const plans = [
  { label: "1 Child", term: "£150", total: "£450" },
  { label: "2 Children", term: "£285", total: "£855" },
  { label: "3 Children", term: "£420", total: "£1260" },
];

const HARROW_HIGH_MAP =
  "https://maps.google.com/maps?q=Harrow%20High%20School%2C%20Gayton%20Rd%2C%20Harrow%2C%20HA1%202JG&t=m&z=10&output=embed&iwloc=near";

export default function MadrasaPage() {
  return (
    <>
      <PageHeader title="Madrasa" />

      <Section tone="ivory" labelledBy="what-we-teach">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Ornament className="mb-5" />
            <h2 id="what-we-teach" className="text-3xl font-semibold tracking-tight sm:text-4xl">
              WHAT DO WE TEACH?
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-stone">
              At our institution, we pride ourselves on having experienced teachers who bring experience and expertise
              to the classroom. We offer a comprehensive curriculum that encompasses a range of essential subjects
              tailored to nurture spiritual growth.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/register-now/" variant="gold">
                REGISTER NOW
              </ButtonLink>
              <ButtonLink href="tel:02084270020" variant="pine" icon="phone">
                Call us
              </ButtonLink>
              <ButtonLink href={site.whatsapp.href} variant="outline" icon="whatsapp">
                WHATSAPP US
              </ButtonLink>
            </div>
          </div>
          <Illustration image={images.madrasa} priority sizes="(min-width: 1024px) 480px, 100vw" />
        </div>
      </Section>

      <Section tone="sand">
        <p className="mx-auto max-w-3xl text-center font-display text-2xl leading-snug text-pine-900 sm:text-3xl">
          Our dedicated educators are proficient in guiding students through the intricate teachings of Qiadah, Quran,
          Tajweed, Arabic, and Islamic Studies
        </p>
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
      </Section>

      <Section tone="pine" labelledBy="programme">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 id="programme" className="text-3xl font-semibold tracking-tight text-ivory sm:text-4xl">
              WeekDays &amp; Weekend madrasa program
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-pine-100">
              Within Islamic Studies, our curriculum extends beyond mere memorisation to delve into the profound
              understanding of Seerah, Fiqh, and Aqeedah, fostering a holistic grasp of Islamic principles. Whether
              you’re a prospective parent seeking a nurturing environment for your child’s educational journey or a
              student eager to embark on a path of knowledge and faith, our institution stands ready to provide a
              supportive and enriching experience.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="flex items-center gap-5 rounded-[var(--radius-card)] bg-ivory p-5 text-pine-950">
              <Image
                src={images.boysAndGirls.src}
                alt={images.boysAndGirls.alt}
                width={images.boysAndGirls.width}
                height={images.boysAndGirls.height}
                sizes="80px"
                className="size-20 shrink-0 rounded-2xl"
              />
              <div>
                <p className="text-sm font-bold tracking-[0.14em] text-gold-700">BOYS &amp; GIRLS</p>
                <p className="font-display text-2xl font-semibold text-pine-900">Aged 5 – 15 yrs</p>
              </div>
            </div>
            <div className="rounded-[var(--radius-card)] bg-ivory p-5">
              <Fact icon="clock" label="Weekdays: Monday-Wednesday" as="p">
                <span className="font-display text-2xl font-semibold text-pine-900">5:00 pm- 6:30 pm</span>
              </Fact>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="ivory" labelledBy="pricing">
        <div className="text-center">
          <Ornament className="mx-auto mb-5" />
          <h2 id="pricing" className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Pricing
          </h2>
        </div>

        <div className="mt-10 overflow-x-auto rounded-[var(--radius-card)] border border-pine-100 bg-white shadow-sm">
          <table className="w-full min-w-[34rem] text-left">
            <caption className="sr-only">Madrasa fees per term</caption>
            <thead>
              <tr className="bg-pine-900 text-ivory">
                <th scope="col" className="px-5 py-4 font-display text-lg font-semibold sm:px-8">
                  Term
                </th>
                {plans.map((p) => (
                  <th key={p.label} scope="col" className="px-5 py-4 text-right font-display text-lg font-semibold sm:px-8">
                    {p.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-pine-100">
              {terms.map((term) => (
                <tr key={term}>
                  <th scope="row" className="px-5 py-4 font-medium text-stone sm:px-8">
                    {term}
                  </th>
                  {plans.map((p) => (
                    <td key={p.label} className="px-5 py-4 text-right tabular-nums sm:px-8">
                      {p.term}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-gold-100">
                <th scope="row" className="px-5 py-4 font-bold text-pine-900 sm:px-8">
                  Total
                </th>
                {plans.map((p) => (
                  <td key={p.label} className="px-5 py-4 text-right text-lg font-bold tabular-nums text-pine-900 sm:px-8">
                    {p.total}
                  </td>
                ))}
              </tr>
            </tfoot>
          </table>
        </div>
      </Section>

      <Section tone="ivory" labelledBy="madrasa-location" className="!pt-0 sm:!pt-0">
        <div className="grid items-center gap-8 rounded-[var(--radius-card)] bg-sand p-6 sm:p-8 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 id="madrasa-location" className="sr-only">
              Madrasa Location
            </h2>
            <Fact icon="pin" label="Harrow High School" as="p">
              <Lines lines={["Gayton Road,", "Harrow,", "HA1 2JG"]} />
            </Fact>
          </div>
          <MapEmbed src={HARROW_HIGH_MAP} title="Map showing Harrow High School, Gayton Road, Harrow" />
        </div>
      </Section>
    </>
  );
}
