import { ContactForm } from "@/components/forms/contact-form";
import { Icon } from "@/components/icons";
import { Card, Lines, MapEmbed, Ornament, PageHeader, Section } from "@/components/ui";
import { footerBlocks, site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Contact Us – Muallim Academy", path: "/contact-us/" });

const locations = [
  {
    heading: footerBlocks.registered.heading,
    lines: footerBlocks.registered.lines,
    map: "https://maps.google.com/maps?q=124%20City%20Road%2C%20London%2C%20EC1V%202NX&t=m&z=10&output=embed&iwloc=near",
  },
  {
    heading: footerBlocks.madrasa.heading,
    lines: footerBlocks.madrasa.lines,
    map: "https://maps.google.com/maps?q=Harrow%20High%20School%20Gayton%20Road%2C%20Harrow%20HA1%202JG%2C%20United%20Kingdom&t=m&z=10&output=embed&iwloc=near",
  },
  {
    heading: footerBlocks.jummah.heading,
    lines: ["Victoria Hall, Harrow", "1-3 ST Sheepcote road", "Harrow Middlesex", "HA1 6QT"],
    map: "https://maps.google.com/maps?q=victoria%20hall%2C%20harrow%201-3%20ST%20Johns%20road%20Harrow%20middlesex%20HA1%206QT&t=m&z=10&output=embed&iwloc=near",
  },
];

export default function ContactUsPage() {
  return (
    <>
      <PageHeader title="Contact Us" />

      <Section tone="ivory">
        <div className="grid gap-6 lg:grid-cols-3">
          {locations.map((loc) => (
            <article key={loc.heading} className="flex flex-col rounded-[var(--radius-card)] border border-pine-100 bg-white p-5 shadow-sm">
              <h2 className="text-2xl font-semibold">{loc.heading}</h2>
              <Ornament className="my-4" />
              <address className="mb-5 not-italic leading-relaxed text-stone">
                <Lines lines={loc.lines} />
              </address>
              <MapEmbed src={loc.map} title={`Map: ${loc.heading}`} className="mt-auto" />
            </article>
          ))}
        </div>
      </Section>

      <Section tone="sand" labelledBy="get-in-touch">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <Card className="p-6 sm:p-10">
            <h2 id="get-in-touch" className="mb-8 text-3xl font-semibold tracking-tight">
              Get In Touch
            </h2>
            <ContactForm />
          </Card>

          <ul className="grid content-start gap-4">
            {[
              { icon: "pin" as const, label: "Address", value: "Gayton Road, Harrow HA1 2JG, Uk" },
              { icon: "phone" as const, label: "Phone", value: site.phone.label, href: site.phone.href },
              { icon: "mail" as const, label: "Email Address", value: site.email.label, href: site.email.href },
            ].map((item) => (
              <li key={item.label} className="flex gap-4 rounded-[var(--radius-card)] bg-pine-900 p-6 text-ivory">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-gold-400 text-pine-950">
                  <Icon name={item.icon} className="size-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold text-gold-200">{item.label}</h3>
                  {item.href ? (
                    <a href={item.href} className="break-words text-pine-50 hover:text-gold-200">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-pine-50">{item.value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
