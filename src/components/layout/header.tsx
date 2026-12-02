"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { images } from "@/content/images";
import { donationHref, mainNav, site } from "@/content/site";
import { Icon } from "../icons";
import { Container, cx } from "../ui";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Header() {
  const pathname = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // Tied to the current path so the menu closes on navigation.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (next: boolean | ((v: boolean) => boolean)) =>
    setOpenOn((prev) => {
      const value = typeof next === "function" ? next(prev === pathname) : next;
      return value ? pathname : null;
    });

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenOn(null);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="header-lift sticky top-0 z-30 border-b border-pine-100/70 bg-ivory/[0.97]">
      <Container className="flex h-20 items-center justify-between gap-6">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Muallim Academy – Home">
          <Image
            src={images.logo.src}
            alt=""
            width={images.logo.width}
            height={images.logo.height}
            preload
            className="h-14 w-auto"
          />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              const cta = item.href === "/register-now/";
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cx(
                      "inline-flex min-h-11 items-center rounded-full px-3 text-[0.9rem] font-medium transition-colors",
                      cta
                        ? cx(
                            "ml-2 border-2 border-pine-800 px-4 font-semibold",
                            active ? "bg-pine-800 text-ivory" : "text-pine-900 hover:bg-pine-800 hover:text-ivory",
                          )
                        : active
                          ? "bg-pine-50 text-pine-900"
                          : "text-stone hover:bg-pine-50 hover:text-pine-900",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          ref={toggle}
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-pine-200 text-pine-900 xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} className="size-6" />
          <span className="sr-only">{open ? "Close Menu" : "Open Menu"}</span>
        </button>
      </Container>

      <div
        id="mobile-menu"
        ref={panel}
        hidden={!open}
        className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-pine-100 bg-ivory xl:hidden"
      >
        <Container className="py-6">
          <nav aria-label="Mobile">
            <ul className="grid gap-1">
              {mainNav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cx(
                        "flex min-h-12 items-center justify-between rounded-xl px-4 text-lg font-medium",
                        active ? "bg-pine-800 text-ivory" : "text-pine-900 hover:bg-pine-50",
                      )}
                    >
                      {item.label}
                      <Icon name="arrowRight" className="size-5 opacity-60" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="mt-6 grid gap-3 border-t border-pine-100 pt-6 text-pine-900">
            <a href={site.phone.href} className="inline-flex min-h-11 items-center gap-3">
              <Icon name="phone" className="size-5 text-gold-600" /> {site.phone.label}
            </a>
            <a
              href={site.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-3"
            >
              <Icon name="whatsapp" className="size-5 text-gold-600" /> {site.whatsapp.label}
              <span className="sr-only">(WhatsApp, opens in a new tab)</span>
            </a>
            <a href={site.email.href} className="inline-flex min-h-11 items-center gap-3 break-all">
              <Icon name="mail" className="size-5 text-gold-600" /> {site.email.label}
            </a>
            <Link
              href={donationHref}
              className="mt-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gold-400 font-semibold text-pine-950"
            >
              <Icon name="heart" className="size-5" /> Donation
            </Link>
          </div>
        </Container>
      </div>
    </header>
  );
}
