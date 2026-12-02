import Image from "next/image";
import { Fact, Lines, MapEmbed, Ornament, PageHeader, Section } from "@/components/ui";
import { images } from "@/content/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Jummah Prayer – Muallim Academy", path: "/jummah-prayer/" });

const VICTORIA_HALL_MAP =
  "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d9916.914593027377!2d-0.3313641!3d51.5823727!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487613ed4bc5c5fd%3A0xf5e3f029f80cbbb1!2sJummah%20Prayer%20in%20Harrow%20-%20Muallim%20Academy!5e0!3m2!1sen!2s!4v1718964108653!5m2!1sen!2s";

export default function JummahPrayerPage() {
  return (
    <>
      <PageHeader
        title="Jummah Prayer"
        intro="We are pleased to invite the entire community to join us for Jummah prayers at Victoria Hall in Harrow."
      />

      <Section tone="ivory" labelledBy="jamaah-prayer">
        <div className="text-center">
          <Ornament className="mx-auto mb-5" />
          <h2 id="jamaah-prayer" className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Jamā’ah Prayer
          </h2>
        </div>
        <ul className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2">
          {[
            { label: "KHUTBA", time: "12:15 PM", image: images.khutba },
            { label: "Jamā’ah", time: "12:45 PM", image: images.jamaah },
          ].map((slot) => (
            <li
              key={slot.label}
              className="flex items-center gap-5 rounded-[var(--radius-card)] border border-pine-100 bg-white p-5 shadow-sm sm:p-6"
            >
              <Image
                src={slot.image.src}
                alt={slot.image.alt}
                width={slot.image.width}
                height={slot.image.height}
                sizes="112px"
                className="size-24 shrink-0 rounded-2xl sm:size-28"
              />
              <div>
                <h3 className="font-sans text-sm font-bold tracking-[0.16em] text-gold-700">{slot.label}</h3>
                <p className="font-display text-4xl font-semibold whitespace-nowrap text-pine-900">{slot.time}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="sand">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="space-y-6">
            <Fact icon="pin" label="LOCATION:" as="h2">
              <Lines lines={["Victoria Hall,", "Harrow HA1 6QT,", "United Kingdom"]} />
            </Fact>
            <p className="leading-relaxed text-stone">
              The main entrance is located next to St a Baptist Church, Sheepcote Rd, Harrow, HA1 2JE
            </p>
            <p className="rounded-2xl bg-pine-900 p-5 font-display text-xl leading-snug text-ivory">
              We have facilities for both men and women, so come and join us every Friday
            </p>
          </div>
          <MapEmbed src={VICTORIA_HALL_MAP} title="Map showing Victoria Hall, Harrow" />
        </div>
      </Section>
    </>
  );
}
