import { JotformEmbed } from "@/components/forms/jotform-embed";
import { Container, PageHeader } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

/**
 * Not in the main navigation: this is the live application page that the
 * "Apply Now" buttons on /adults-quran-class/ link to.
 */
export const metadata = pageMetadata({ title: "Adult Quran Class – Muallim Academy", path: "/adult-quran-class/" });

export default function AdultQuranClassApplicationPage() {
  return (
    <>
      <PageHeader title="Adult Quran Class" />
      <div className="bg-geometric bg-sand py-16 sm:py-24">
        <Container className="max-w-3xl">
          {/* Same Jotform as the live site ("Adults Quran Class – Every Tuesdays at 8 pm"). */}
          <div className="overflow-hidden rounded-[var(--radius-card)] border border-pine-100 bg-white p-2 shadow-sm sm:p-4">
            <JotformEmbed formId="231153873400347" title="Adults Quran Class application" initialHeight={1900} />
          </div>
        </Container>
      </div>
    </>
  );
}
