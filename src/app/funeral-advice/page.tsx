import { Icon } from "@/components/icons";
import { Card, Illustration, Ornament, PageHeader, Section } from "@/components/ui";
import { images } from "@/content/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Funeral Advice – Muallim Academy", path: "/funeral-advice/" });

type Contact = {
  name: string;
  lines?: string[];
  phone: { label: string; href: string };
  note?: string;
  email?: string;
};

const mosques: Contact[] = [
  {
    name: "Al Janaza Funeral Services",
    phone: { label: "020 8531 2047", href: "tel:02085312047" },
    email: "info@aljanaza.org",
  },
  {
    name: "Harrow Central Mosque",
    phone: { label: "0208 861 1234", href: "tel:02088611234" },
    note: "(option 5)",
  },
  {
    name: "Wembley Central Mosque",
    lines: ["Contact: Brother Mehboob"],
    phone: { label: "07939 239238", href: "tel:07939239238" },
    email: "wembleycentralmasjid@gmail.com",
  },
  {
    name: "Hendon Mosque",
    lines: ["Funeral director for Hendon Mosque: Imam Ibrahim Ghari"],
    phone: { label: "07949 537 968", href: "tel:07949537968" },
  },
];

export default function FuneralAdvicePage() {
  return (
    <>
      <PageHeader title="Funeral Advice" />

      <Section tone="ivory">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col gap-8 lg:sticky lg:top-28">
            <Illustration image={images.funeralAdvice} sizes="(min-width: 1024px) 460px, 100vw" className="order-2 hidden lg:order-1 lg:block" />
            <p className="order-1 font-display text-2xl leading-snug text-pine-900 sm:text-3xl lg:order-2">
              The paperwork required for burial varies depending on the circumstances of the death.
            </p>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-stone">
            <Card className="border-l-4 border-l-gold-500">
              <p>
                For expected deaths or those not referred to the Coroner, a Formal Notice and Medical Certificate on
                Cause of Death are needed, along with a Certificate for Burial (Green Form) provided by the Registrar.
                Unexpected deaths referred to the Coroner require Form 100 (Pink Form) or Form 101 (Order for Burial),
                along with the Green Form if Form 100 is given.
              </p>
            </Card>
            <p>
              Stillborns below the 24th week of pregnancy require specific forms detailing the stillbirth, while those in
              or after the 24th week require a Medical Certificate of Stillbirth and a Certificate of Registration of
              Stillbirth.
            </p>
            <p>
              Registration of the death should occur promptly at the Registrar of Deaths for the sub-district where the
              death occurred, with necessary documents including the Medical Certificate or Pink Form, the deceased’s
              medical card, birth and marriage certificates if available, and relevant personal details.
            </p>
            <p>
              Funeral arrangements, including body preparation, transportation, and burial, are facilitated once the
              necessary burial documents are obtained, either through a Muslim funeral director or arrangements made
              independently with assistance from the local mosque or community. It’s also advisable to check if the
              deceased had prearranged burial plans.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="sand" labelledBy="local-mosques">
        <div className="text-center">
          <Ornament className="mx-auto mb-5" />
          <h2 id="local-mosques" className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Local mosques that provide funeral services include:
          </h2>
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2">
          {mosques.map((m) => (
            <li key={m.name}>
              <Card className="h-full">
                <h3 className="text-xl font-semibold">{m.name}</h3>
                {m.lines?.map((l) => (
                  <p key={l} className="mt-2 text-stone">
                    {l}
                  </p>
                ))}
                <div className="mt-4 grid gap-2">
                  <p className="flex flex-wrap items-center gap-x-2">
                    <a
                      href={m.phone.href}
                      className="inline-flex min-h-10 items-center gap-2 font-semibold text-pine-800 hover:text-pine-600"
                    >
                      <Icon name="phone" className="size-4 text-gold-600" />
                      {m.phone.label}
                    </a>
                    {m.note ? <span className="text-stone">{m.note}</span> : null}
                  </p>
                  {m.email ? (
                    <a
                      href={`mailto:${m.email}`}
                      className="inline-flex min-h-10 items-center gap-2 break-all text-pine-800 hover:text-pine-600"
                    >
                      <Icon name="mail" className="size-4 shrink-0 text-gold-600" />
                      {m.email}
                    </a>
                  ) : null}
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
