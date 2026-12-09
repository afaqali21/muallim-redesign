import { Icon, type IconName } from "@/components/icons";
import { Tabs } from "@/components/interactive/tabs";
import { PageHero } from "@/components/page-hero";
import { Card, Eyebrow, Section, SectionTitle } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Funeral Advice – Muallim Academy", path: "/funeral-advice/" });

type Contact = {
  name: string;
  person?: string;
  phone: { label: string; href: string };
  note?: string;
  email?: string;
};

const contacts: Contact[] = [
  { name: "Al Janaza Funeral Services", phone: { label: "020 8531 2047", href: "tel:02085312047" }, email: "info@aljanaza.org" },
  { name: "Harrow Central Mosque", phone: { label: "0208 861 1234", href: "tel:02088611234" }, note: "Option 5" },
  {
    name: "Wembley Central Mosque",
    person: "Contact: Brother Mehboob",
    phone: { label: "07939 239238", href: "tel:07939239238" },
    email: "wembleycentralmasjid@gmail.com",
  },
  {
    name: "Hendon Mosque",
    person: "Funeral director: Imam Ibrahim Ghari",
    phone: { label: "07949 537 968", href: "tel:07949537968" },
  },
];

function DocList({ intro, docs }: { intro: string; docs: string[] }) {
  return (
    <div>
      <p className="max-w-3xl text-[1.0625rem] leading-[1.7] text-muted">{intro}</p>
      <ul className="mt-7 grid gap-3 sm:grid-cols-2">
        {docs.map((d) => (
          <li key={d} className="flex items-start gap-3 rounded-2xl bg-ivory p-4">
            <Icon name="doc" className="mt-0.5 size-5 shrink-0 text-gold-700" />
            <span className="font-medium text-teal-900">{d}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const steps: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "doc",
    title: "Obtain the documents",
    text: "The paperwork required for burial varies depending on the circumstances of the death. Choose the situation above to see what is needed.",
  },
  {
    icon: "pen",
    title: "Register the death promptly",
    text: "Registration of the death should occur promptly at the Registrar of Deaths for the sub-district where the death occurred, with necessary documents including the Medical Certificate or Pink Form, the deceased’s medical card, birth and marriage certificates if available, and relevant personal details.",
  },
  {
    icon: "heart",
    title: "Arrange the funeral",
    text: "Funeral arrangements, including body preparation, transportation, and burial, are facilitated once the necessary burial documents are obtained, either through a Muslim funeral director or arrangements made independently with assistance from the local mosque or community. It’s also advisable to check if the deceased had prearranged burial plans.",
  },
];

export default function FuneralAdvicePage() {
  return (
    <div className="calm">
      <PageHero
        title="Funeral Advice"
        eyebrow="Guidance when you need it most"
        arabic="إِنَّا لِلَّٰهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ"
        arabicLabel="To Allah we return"
        intro="We help families with body preparation, transport and burial arrangements, which proceed once the required burial documents are obtained."
      />

      <Section labelledBy="documents">
        <SectionTitle
          id="documents"
          eyebrow="Documents needed"
          title="The paperwork depends on the circumstances."
          intro="Select the situation that applies to see which documents are required."
        />
        <div className="mt-12">
          <Tabs
            label="Circumstances of the death"
            tabs={[
              {
                title: "Expected death",
                content: (
                  <DocList
                    intro="For expected deaths or those not referred to the Coroner, a Formal Notice and Medical Certificate on Cause of Death are needed, along with a Certificate for Burial (Green Form) provided by the Registrar."
                    docs={["Formal Notice", "Medical Certificate of Cause of Death", "Certificate for Burial (Green Form) from the Registrar"]}
                  />
                ),
              },
              {
                title: "Referred to the Coroner",
                content: (
                  <DocList
                    intro="Unexpected deaths referred to the Coroner require Form 100 (Pink Form) or Form 101 (Order for Burial), along with the Green Form if Form 100 is given."
                    docs={["Form 100 (Pink Form), or", "Form 101 (Order for Burial)", "Green Form (also needed if Form 100 is issued)"]}
                  />
                ),
              },
              {
                title: "Stillbirth",
                content: (
                  <DocList
                    intro="Stillborns below the 24th week of pregnancy require specific forms detailing the stillbirth, while those in or after the 24th week require a Medical Certificate of Stillbirth and a Certificate of Registration of Stillbirth."
                    docs={[
                      "Before 24 weeks: specific forms detailing the stillbirth",
                      "24 weeks or later: Medical Certificate of Stillbirth",
                      "24 weeks or later: Certificate of Registration of Stillbirth",
                    ]}
                  />
                ),
              },
            ]}
          />
        </div>
      </Section>

      <Section tone="sand" labelledBy="steps">
        <SectionTitle id="steps" center eyebrow="Step by step" title="What to do next." />
        <ol className="mt-14 grid gap-[18px] lg:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-[28px] border border-line bg-card p-8">
              <div className="flex items-center gap-4">
                <span className="grid size-12 place-items-center rounded-full border border-gold-400 font-display text-2xl font-bold text-teal-900">
                  {i + 1}
                </span>
                <Icon name={s.icon} className="size-5 text-gold-700" />
              </div>
              <h3 className="mt-6 text-[2rem] leading-tight">{s.title}</h3>
              <p className="mt-3 leading-[1.7] text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="contacts">
        <SectionTitle id="contacts" eyebrow="Who to contact" title="Local mosques that provide funeral services." />
        <ul className="mt-12 grid gap-[18px] sm:grid-cols-2">
          {contacts.map((c) => (
            <Card as="li" key={c.name} lift={false} className="flex flex-col">
              <h3 className="text-[1.875rem] leading-tight">{c.name}</h3>
              {c.person ? <p className="mt-2 text-muted">{c.person}</p> : null}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={c.phone.href}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-teal-900 px-5 font-bold text-ivory hover:bg-teal-800"
                >
                  <Icon name="phone" className="size-4 text-gold-200" />
                  {c.phone.label}
                </a>
                {c.note ? <Eyebrow>{c.note}</Eyebrow> : null}
              </div>
              {c.email ? (
                <a
                  href={`mailto:${c.email}`}
                  className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold break-all text-gold-700 hover:text-gold-800"
                >
                  <Icon name="mail" className="size-4 shrink-0" />
                  {c.email}
                </a>
              ) : null}
            </Card>
          ))}
        </ul>
      </Section>
    </div>
  );
}
