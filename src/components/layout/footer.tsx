import Image from "next/image";
import { images } from "@/content/images";
import { footerBlocks, site } from "@/content/site";
import { Icon } from "../icons";
import { Container, Lines } from "../ui";
import { SocialLinks } from "./social-links";

/** Live footer reads "Muallim Academy Copyright 2026 - …". Update yearly. */
const COPYRIGHT_YEAR = "2026";

function FooterHeading({ children }: { children: string }) {
  return <h2 className="font-display text-xl font-semibold text-gold-200">{children}</h2>;
}

export function Footer() {
  return (
    <footer className="relative bg-pine-950 text-pine-100">
      <div aria-hidden className="bg-geometric absolute inset-0 opacity-40" />
      <Container className="relative grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[auto_1fr_1fr_1fr] lg:gap-10">
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="inline-block rounded-2xl bg-ivory p-3">
            <Image
              src={images.logo.src}
              alt={images.logo.alt}
              width={images.logo.width}
              height={images.logo.height}
              className="h-24 w-auto"
            />
          </div>
        </div>

        <div className="space-y-4">
          <FooterHeading>{footerBlocks.registered.heading}</FooterHeading>
          <address className="not-italic leading-relaxed">
            <Lines lines={footerBlocks.registered.lines} />
          </address>
          <dl className="space-y-2 text-sm">
            <div>
              <dt className="text-pine-300">Call us:</dt>
              <dd>
                <a href={site.phone.href} className="inline-flex min-h-8 items-center gap-2 hover:text-gold-200">
                  <Icon name="phone" className="size-4 text-gold-300" />
                  {site.phone.label}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-pine-300">Whatsapp us:</dt>
              <dd>
                <a
                  href={site.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-8 items-center gap-2 hover:text-gold-200"
                >
                  <Icon name="whatsapp" className="size-4 text-gold-300" />
                  {site.whatsapp.label}
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="space-y-4">
          <FooterHeading>{footerBlocks.madrasa.heading}</FooterHeading>
          <address className="not-italic leading-relaxed">
            <Lines lines={footerBlocks.madrasa.lines} />
          </address>
          <dl className="space-y-2 text-sm">
            <div>
              <dt className="text-pine-300">Email:</dt>
              <dd>
                <a href={site.email.href} className="inline-flex min-h-8 items-center gap-2 break-all hover:text-gold-200">
                  <Icon name="mail" className="size-4 shrink-0 text-gold-300" />
                  {site.email.label}
                </a>
              </dd>
            </div>
          </dl>
          <p className="text-sm">Registered Charity No: {site.charityNumber}</p>
          <SocialLinks className="pt-1 text-ivory" />
        </div>

        <div className="space-y-4">
          <FooterHeading>{footerBlocks.jummah.heading}</FooterHeading>
          <address className="not-italic leading-relaxed">
            <Lines lines={footerBlocks.jummah.lines} />
          </address>
          <dl className="text-sm">
            <dt className="text-pine-300">Website:</dt>
            <dd>
              <a href={site.website.href} className="inline-flex min-h-8 items-center hover:text-gold-200">
                {site.website.label}
              </a>
            </dd>
          </dl>
        </div>
      </Container>

      <div className="relative border-t border-ivory/10">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 text-center text-sm text-pine-200 sm:flex-row sm:text-left">
          <p>
            Muallim Academy Copyright {COPYRIGHT_YEAR} - All Rights Reserved | Designed By{" "}
            <a href={site.credits.designedBy.href} className="underline-offset-4 hover:text-gold-200 hover:underline">
              {site.credits.designedBy.label}
            </a>{" "}
            | Managed By{" "}
            <a href={site.credits.managedBy.href} className="underline-offset-4 hover:text-gold-200 hover:underline">
              {site.credits.managedBy.label}
            </a>
          </p>
          <a
            href="#top"
            className="grid size-11 shrink-0 place-items-center rounded-full border border-ivory/20 hover:border-gold-300 hover:text-gold-200"
          >
            <Icon name="chevronDown" className="size-5 rotate-180" />
            <span className="sr-only">Back to top</span>
          </a>
        </Container>
      </div>
    </footer>
  );
}
