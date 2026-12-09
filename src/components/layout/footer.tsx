import Image from "next/image";
import Link from "next/link";
import { images } from "@/content/images";
import { donationHref, site } from "@/content/site";
import { Icon } from "../icons";
import { Container } from "../ui";
import { SocialLinks } from "./social-links";

const COPYRIGHT_YEAR = "2026";

const explore = [
  { label: "Madrasa", href: "/madrasa/" },
  { label: "Jummah", href: "/jummah-prayer/" },
  { label: "Adult Quran Class", href: "/adults-quran-class/" },
  { label: "Volunteering", href: "/volunteering/" },
  { label: "Funeral", href: "/funeral-advice/" },
  { label: "Donation", href: donationHref },
  { label: "Register Now", href: "/register-now/" },
  { label: "Contact Us", href: "/contact-us/" },
];

function Heading({ children }: { children: string }) {
  return <h2 className="font-sans text-xs font-bold tracking-[0.2em] text-gold-200 uppercase">{children}</h2>;
}

export function Footer() {
  return (
    <footer className="bg-teal-950 px-0 pt-20 pb-8 text-sm text-teal-100">
      <Container className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="inline-block rounded-2xl bg-ivory p-2.5 ring-1 ring-gold-400/70">
            <Image
              src={images.logo.src}
              alt=""
              width={images.logo.width}
              height={images.logo.height}
              sizes="96px"
              className="h-24 w-auto"
            />
          </div>
          <p className="mt-5 font-display text-[1.875rem] font-bold text-ivory">Muallim Academy</p>
          <p className="mt-3 leading-[1.7]">Registered address: 124 City Road, London, EC1V 2NX</p>
          <p className="mt-2 leading-[1.7]">Registered charity no. {site.charityNumber}</p>
          <SocialLinks className="mt-5" />
        </div>

        <div>
          <Heading>Locations</Heading>
          <p className="mt-3.5 leading-[1.7]">
            <b className="text-ivory">Madrasa</b>
            <br />
            Harrow High School, Gayton Road, Harrow HA1 2JG
          </p>
          <p className="mt-3 leading-[1.7]">
            <b className="text-ivory">Jummah &amp; Adults Quran Class</b>
            <br />
            Victoria Hall, Harrow HA1 6QT
          </p>
        </div>

        <div>
          <Heading>Contact</Heading>
          <ul className="mt-2 grid">
            <li>
              <a href={site.phone.href} className="inline-flex min-h-10 items-center hover:text-gold-200">
                Phone · {site.phone.label}
              </a>
            </li>
            <li>
              <a
                href={site.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center hover:text-gold-200"
              >
                WhatsApp · {site.whatsapp.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={site.email.href} className="inline-flex min-h-10 items-center break-all hover:text-gold-200">
                {site.email.label}
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Footer">
          <Heading>Explore</Heading>
          <ul className="mt-2 grid grid-cols-2 gap-x-4 lg:grid-cols-1">
            {explore.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-10 items-center text-[#e9e2d2] hover:text-gold-200">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      <Container className="mt-14">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gold-200/18 pt-6 pr-16 text-[0.8125rem] text-teal-200 sm:pr-0">
          <p>
            © {COPYRIGHT_YEAR} Muallim Academy · Designed by{" "}
            <a href={site.credits.designedBy.href} className="underline-offset-4 hover:text-gold-200 hover:underline">
              {site.credits.designedBy.label}
            </a>{" "}
            and managed by{" "}
            <a href={site.credits.managedBy.href} className="underline-offset-4 hover:text-gold-200 hover:underline">
              {site.credits.managedBy.label}
            </a>
          </p>
          <a href="#top" className="inline-flex min-h-11 items-center gap-1.5 text-gold-200 hover:text-[#fff3cf]">
            Back to top <Icon name="arrowUp" className="size-4" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
