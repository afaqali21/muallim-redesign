import { ButtonLink, Illustration, Ornament, PageHeader, Section } from "@/components/ui";
import { images } from "@/content/images";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Volunteering – Muallim Academy", path: "/volunteering/" });

const CALL = "tel:02084270020";

function Actions({ whatsappLabel }: { whatsappLabel: string }) {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <ButtonLink href={CALL} variant="pine" icon="phone">
        CALL US
      </ButtonLink>
      <ButtonLink href={site.whatsapp.href} variant="outline" icon="whatsapp">
        {whatsappLabel}
      </ButtonLink>
    </div>
  );
}

export default function VolunteeringPage() {
  return (
    <>
      <PageHeader title="Volunteering" />

      <Section tone="ivory" labelledBy="jummah-volunteers">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Ornament className="mb-5" />
            <h2 id="jummah-volunteers" className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Volunteers for Jummah prayers
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-stone">
              We need volunteers to lend a helping hand in setting up one hour before Jummah prayers each week. Your
              assistance in preparing the space ensures that our congregants can gather in a welcoming and organized
              environment to engage in this sacred tradition.
            </p>
            <Actions whatsappLabel="WHATSAPP" />
          </div>
          <Illustration image={images.volunteering} priority sizes="(min-width: 1024px) 560px, 100vw" />
        </div>
      </Section>

      <Section tone="sand" labelledBy="madrasah-volunteers">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="lg:order-2">
            <Ornament className="mb-5" />
            <h2 id="madrasah-volunteers" className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Volunteers for Madrasah
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-stone">
              Additionally, we welcome volunteers to join us in supporting our Madrasah classes held from Monday to
              Wednesday, 5:00 pm to 6:30 pm. Your involvement in these sessions helps create a nurturing educational
              atmosphere for our students as they delve into Islamic teachings and learning.
            </p>
            <p className="mt-4 leading-relaxed text-stone">
              Whether you have a passion for event coordination or a desire to contribute to the education of our youth,
              your time and dedication are invaluable to our community. Join us in making a meaningful difference by
              volunteering your time and skills to support our programs and events!
            </p>
            <Actions whatsappLabel="Whatsapp" />
          </div>
          <div className="lg:order-1">
            <Illustration image={images.madrasa} sizes="(min-width: 1024px) 560px, 100vw" />
          </div>
        </div>
      </Section>
    </>
  );
}
