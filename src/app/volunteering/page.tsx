import { PageHero } from "@/components/page-hero";
import { CtaPanel } from "@/components/sections";
import { Badge, Button, Card, Container, Eyebrow, Fact, Rosette, Section, SectionTitle } from "@/components/ui";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Volunteering – Muallim Academy", path: "/volunteering/" });

const CALL = "tel:02084270020";

function Actions({ dark, role }: { dark?: boolean; role: string }) {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <Button href={CALL} variant={dark ? "gold" : "teal"} icon="phone" srContext={`about ${role}`}>
        Call us
      </Button>
      <Button href={site.whatsapp.href} variant={dark ? "ghost" : "outline"} icon="whatsapp" srContext={`about ${role}`}>
        WhatsApp
      </Button>
    </div>
  );
}

export default function VolunteeringPage() {
  return (
    <>
      <PageHero
        title="Volunteering"
        eyebrow="Give one hour a week"
        arabic="خدمة"
        arabicLabel="Service"
        intro="Whether you have a passion for event coordination or a desire to contribute to the education of our youth, your time and dedication are invaluable to our community."
        actions={
          <>
            <Button href={CALL} icon="phone">
              Call us
            </Button>
            <Button href={site.whatsapp.href} variant="ghost" icon="whatsapp">
              WhatsApp us
            </Button>
          </>
        }
      />

      <Section labelledBy="roles">
        <SectionTitle id="roles" eyebrow="Two ways to help" title="Choose where you’d like to serve." />
        <div className="mt-14 grid gap-[18px] lg:grid-cols-2">
          <Card as="article" dark className="relative flex flex-col overflow-hidden rounded-[28px] !p-8 sm:!p-10">
            <Rosette className="-top-40 -right-48 size-[480px] opacity-[0.16]" />
            <div className="relative flex flex-wrap items-center justify-between gap-3">
              <Eyebrow dark>Jummah setup</Eyebrow>
              <Badge tone="gold">Every Friday</Badge>
            </div>
            <h2 className="relative mt-4 text-[2.75rem] leading-[1.05] text-ivory">Volunteers for Jummah prayers</h2>
            <p className="relative mt-4 leading-[1.7] text-teal-100">
              We need volunteers to lend a helping hand in setting up one hour before Jummah prayers each week. Your
              assistance in preparing the space ensures that our congregants can gather in a welcoming and organized
              environment to engage in this sacred tradition.
            </p>
            <div className="relative mt-8 grid gap-5 border-t border-gold-200/20 pt-7 sm:grid-cols-2">
              <Fact icon="clock" label="When" dark>
                One hour before Jummah, every Friday
              </Fact>
              <Fact icon="pin" label="Where" dark>
                Victoria Hall, Harrow HA1 6QT
              </Fact>
            </div>
            <div className="relative mt-auto">
              <Actions dark role="Jummah setup" />
            </div>
          </Card>

          <Card as="article" className="flex flex-col rounded-[28px] !p-8 sm:!p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Eyebrow>Madrasa support</Eyebrow>
              <Badge>Mon–Wed</Badge>
            </div>
            <h2 className="mt-4 text-[2.75rem] leading-[1.05]">Volunteers for Madrasah</h2>
            <p className="mt-4 leading-[1.7] text-muted">
              Additionally, we welcome volunteers to join us in supporting our Madrasah classes held from Monday to
              Wednesday, 5:00 pm to 6:30 pm. Your involvement in these sessions helps create a nurturing educational
              atmosphere for our students as they delve into Islamic teachings and learning.
            </p>
            <div className="mt-8 grid gap-5 border-t border-line pt-7 sm:grid-cols-2">
              <Fact icon="clock" label="When">
                Monday–Wednesday, 5:00–6:30 pm
              </Fact>
              <Fact icon="users" label="Suits">
                Event coordination or an interest in youth education
              </Fact>
            </div>
            <div className="mt-auto">
              <Actions role="Madrasa support" />
            </div>
          </Card>
        </div>
      </Section>

      <section aria-labelledby="join" className="pb-20 sm:pb-28">
        <Container>
          <CtaPanel
            id="join"
            eyebrow="Share in the reward"
            title="Your time makes a meaningful difference."
            actions={
              <>
                <Button href={CALL} size="lg" icon="phone">
                  Call 0208 427 0020
                </Button>
                <Button href={site.email.href} size="lg" variant="ghost" icon="mail">
                  Email us
                </Button>
              </>
            }
          >
            <p>
              Join us in making a meaningful difference by volunteering your time and skills to support our programs and
              events!
            </p>
          </CtaPanel>
        </Container>
      </section>
    </>
  );
}
