"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { images } from "@/content/images";
import { donationHref, mainNav, registerHref, site } from "@/content/site";
import { Icon } from "../icons";
import { Container, cx } from "../ui";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/** Main navigation. Rendered at the top of every dark hero (see PageHero and the homepage). */
export function Header() {
  const pathname = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);

  // Tied to the current path so the menu closes on navigation.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenOn(null);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="relative z-20">
      <Container className="flex items-center justify-between gap-x-6 gap-y-4 py-5 nav:py-[22px]">
        <Link href="/" className="shrink-0 rounded-2xl bg-ivory p-1.5 ring-1 ring-gold-400/70 transition-shadow hover:ring-gold-200">
          {/* The logo's lettering is black, so it sits on an ivory tile over the dark hero. */}
          <Image
            src={images.logo.src}
            alt="Muallim Academy – Home"
            width={images.logo.width}
            height={images.logo.height}
            preload
            sizes="64px"
            className="h-14 w-auto nav:h-16"
          />
        </Link>

        <nav aria-label="Main" className="hidden nav:block">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm font-medium xl:gap-x-[26px]">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cx(
                      "relative inline-flex min-h-11 items-center transition-colors",
                      active
                        ? "text-gold-200 after:absolute after:inset-x-0 after:bottom-2 after:h-px after:bg-gold-200"
                        : "text-[#e9e2d2] hover:text-gold-200",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden shrink-0 gap-2.5 nav:flex">
          <Link
            href={donationHref}
            aria-current={isActive(pathname, donationHref) ? "page" : undefined}
            className="btn inline-flex min-h-11 items-center rounded-full border border-gold-200/50 px-5 text-sm font-semibold text-gold-200 hover:bg-gold-200/12 hover:text-[#fff3cf]"
          >
            Donate
          </Link>
          <Link
            href={registerHref}
            aria-current={isActive(pathname, registerHref) ? "page" : undefined}
            className="btn gold inline-flex min-h-11 items-center rounded-full px-[22px] text-sm font-bold text-ink"
          >
            Register Now
          </Link>
        </div>

        <button
          ref={toggle}
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-gold-200/40 text-gold-200 nav:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpenOn(open ? null : pathname)}
        >
          <Icon name={open ? "close" : "menu"} className="size-6" />
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </Container>

      {/* Animated slide-down: grid rows 0fr → 1fr. `inert` keeps the closed menu out of the tab order. */}
      <div
        id="mobile-menu"
        inert={!open}
        className={cx(
          "grid transition-[grid-template-rows,opacity,visibility] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] nav:hidden",
          open ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <Container className="pb-6">
            <nav aria-label="Mobile" className="rounded-3xl border border-gold-200/20 bg-teal-950/70 p-3">
              <ul className="grid">
                {mainNav.map((item) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cx(
                          "flex min-h-12 items-center justify-between rounded-2xl px-4 text-base font-medium",
                          active ? "bg-gold-200/10 text-gold-200" : "text-ivory hover:bg-white/5",
                        )}
                      >
                        {item.label}
                        <Icon name="arrowRight" className="size-4 opacity-60" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-gold-200/15 px-1 pt-4">
                <Link
                  href={donationHref}
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold-200/50 text-sm font-semibold text-gold-200"
                >
                  Donate
                </Link>
                <Link
                  href={registerHref}
                  className="gold inline-flex min-h-12 items-center justify-center rounded-full text-sm font-bold text-ink"
                >
                  Register Now
                </Link>
              </div>
              <div className="mt-3 grid gap-1 px-3 pb-1 text-sm text-teal-100">
                <a href={site.phone.href} className="inline-flex min-h-11 items-center gap-3">
                  <Icon name="phone" className="size-4 text-gold-200" /> {site.phone.label}
                </a>
                <a href={site.email.href} className="inline-flex min-h-11 items-center gap-3 break-all">
                  <Icon name="mail" className="size-4 text-gold-200" /> {site.email.label}
                </a>
              </div>
            </nav>
          </Container>
        </div>
      </div>
    </header>
  );
}
