import { ContactForm } from "@/components/forms/contact-form";
import { Icon, type IconName } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { LocationCard } from "@/components/sections";
import { Card, Section, SectionTitle, SmartLink } from "@/components/ui";
import { places } from "@/content/programmes";
import { footerBlocks, site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Contact Us – Muallim Academy", path: "/contact-us/" });

const methods: { icon: IconName; title: string; value: string; href: string }[] = [
  { icon: "phone", title: "Call", value: site.phone.label, href: site.phone.href },
  { icon: "whatsapp", title: "WhatsApp", value: site.whatsapp.label, href: site.whatsapp.href },
  { icon: "mail", title: "Email", value: site.email.label, href: site.email.href },
];

const locations = [
  { heading: footerBlocks.registered.heading, lines: footerBlocks.registered.lines, map: places.registered.map },
  { heading: footerBlocks.madrasa.heading, lines: footerBlocks.madrasa.lines, map: places.harrowHigh.map },
  {
    heading: footerBlocks.jummah.heading,
    lines: ["Victoria Hall, Harrow", "1-3 ST Sheepcote road", "Harrow Middlesex", "HA1 6QT"],
    map: places.victoriaHall.map,
  },
];

export default function ContactUsPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        eyebrow="We’d love to hear from you"
        arabic="السلام"
        arabicLabel="Peace"
        intro="Questions about the Madrasa, the Adults Quran Class, Jummah or volunteering? Call, message us on WhatsApp, or send a message below."
      />

      <section aria-label="Ways to contact us" className="relative z-10 -mt-6 sm:-mt-10">
        <ul className="mx-auto grid w-full max-w-[1240px] gap-[18px] px-6 md:grid-cols-3">
          {methods.map((m) => (
            <li key={m.title}>
              <SmartLink
                href={m.href}
                className="lift flex h-full items-center gap-5 rounded-3xl border border-line bg-card p-6"
              >
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-teal-900 text-gold-200">
                  <Icon name={m.icon} className="size-6" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-bold tracking-[0.18em] text-gold-700 uppercase">{m.title}</span>
                  <span className="mt-1 block font-semibold break-all text-teal-900">{m.value}</span>
                </span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </section>

      <Section labelledBy="get-in-touch">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <SectionTitle
            id="get-in-touch"
            eyebrow="Send a message"
            title="Get In Touch"
            intro="Fill in the form and we will reply by email as soon as we can."
          />
          <Card lift={false} className="rounded-[28px] !p-6 sm:!p-10">
            <ContactForm />
          </Card>
        </div>
      </Section>

      <Section tone="sand" labelledBy="locations">
        <SectionTitle id="locations" center eyebrow="Find us" title="Our locations." />
        <div className="mt-14 grid gap-[18px] lg:grid-cols-3">
          {locations.map((l) => (
            <LocationCard key={l.heading} heading={l.heading} lines={l.lines} map={l.map} />
          ))}
        </div>
      </Section>
    </>
  );
}
