import { JotformEmbed } from "@/components/forms/jotform-embed";
import { Container, PageHeader } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Register Now – Muallim Academy", path: "/register-now/" });

export default function RegisterNowPage() {
  return (
    <>
      <PageHeader title="Register Now" />
      <div className="bg-geometric bg-sand py-16 sm:py-24">
        <Container className="max-w-3xl">
          {/* Same Jotform as the live site ("Request to register"). */}
          <div className="overflow-hidden rounded-[var(--radius-card)] border border-pine-100 bg-white p-2 shadow-sm sm:p-4">
            <JotformEmbed formId="230223630764045" title="Request to register" initialHeight={620} />
          </div>
        </Container>
      </div>
    </>
  );
}
