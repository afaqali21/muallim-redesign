import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <PageHero
      title="Page not found"
      crumb="Not found"
      eyebrow="404"
      arabic="الطريق"
      arabicLabel="The way"
      intro="Sorry, we couldn’t find that page. It may have moved."
      actions={
        <Button href="/" arrow>
          Back to the homepage
        </Button>
      }
    />
  );
}
