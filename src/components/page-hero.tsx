import Link from "next/link";
import type { ReactNode } from "react";
import { Header } from "./layout/header";
import { ArchEdge, Container, GirihPattern, Medallion } from "./ui";

/**
 * Dark teal hero used by every inner page: navigation, breadcrumb, gold eyebrow,
 * large serif heading, intro, calls to action and a rotating medallion with an
 * Arabic word, ending in a curved arch into the ivory page.
 */
export function PageHero({
  title,
  crumb,
  eyebrow,
  intro,
  actions,
  badges,
  arabic,
  arabicLabel,
}: {
  title: ReactNode;
  /** Breadcrumb label (defaults to the title when it is plain text). */
  crumb?: string;
  eyebrow: string;
  intro?: ReactNode;
  actions?: ReactNode;
  badges?: ReactNode;
  arabic: string;
  arabicLabel: string;
}) {
  const crumbLabel = crumb ?? (typeof title === "string" ? title : "");
  return (
    <div className="relative overflow-hidden bg-hero text-ivory">
      <GirihPattern id="girih-hero" />
      <Header />

      <Container className="relative grid items-center gap-12 pt-8 pb-28 sm:pt-12 sm:pb-36 md:grid-cols-[1.35fr_1fr] lg:gap-16">
        <div className="min-w-0">
          <nav aria-label="Breadcrumb" className="up text-sm text-teal-200">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-gold-200">
                  Home
                </Link>
              </li>
              <li aria-hidden className="text-gold-400">
                /
              </li>
              <li aria-current="page" className="text-teal-100">
                {crumbLabel}
              </li>
            </ol>
          </nav>

          <p className="up d1 mt-6 inline-flex items-center gap-2.5 rounded-full border border-gold-200/35 px-4 py-2 text-xs tracking-[0.2em] text-gold-200 uppercase">
            <span aria-hidden className="glow size-[7px] rounded-full bg-gold-200" />
            {eyebrow}
          </p>
          <h1 className="up-h d1 mt-6 text-[clamp(2.75rem,6.4vw,5.5rem)] leading-[0.98] text-ivory">{title}</h1>
          {badges ? <div className="up d2 mt-6 flex flex-wrap gap-2.5">{badges}</div> : null}
          {intro ? (
            <div className="up d2 mt-6 max-w-[560px] text-base leading-[1.7] text-teal-100 sm:text-lg">{intro}</div>
          ) : null}
          {actions ? <div className="up d3 mt-9 flex flex-wrap gap-3.5">{actions}</div> : null}
        </div>

        <div className="up d2 hidden justify-center sm:flex">
          <Medallion arabic={arabic} label={arabicLabel} className="max-w-[380px]" />
        </div>
      </Container>

      <ArchEdge />
    </div>
  );
}
