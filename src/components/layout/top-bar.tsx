import Link from "next/link";
import { donationHref, site } from "@/content/site";
import { formatTime, getPrayerTimes } from "@/lib/prayer-times";
import { Icon } from "../icons";
import { PrayerTimesPopover } from "./prayer-times-popover";
import { SocialLinks } from "./social-links";

export async function TopBar() {
  const today = await getPrayerTimes();
  const t = today?.times;
  const rows = t
    ? [
        { name: "Fajr", time: formatTime(t.fajr) },
        { name: "Sunrise", time: formatTime(t.sunrise) },
        { name: "Dhuhr", time: formatTime(t.dhuhr) },
        { name: "Asr", time: formatTime(t.asr) },
        { name: "Maghrib", time: formatTime(t.maghrib) },
        { name: "Isha", time: formatTime(t.isha) },
      ]
    : [];
  const dateLabel = today
    ? new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(
        new Date(`${today.date}T12:00:00Z`),
      )
    : "";

  return (
    <div className="relative z-40 bg-pine-950 text-[0.8125rem] text-pine-50">
      <div className="mx-auto flex min-h-11 w-full max-w-7xl items-center justify-between gap-x-6 gap-y-1 px-5 py-1.5 sm:px-8">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-0.5">
          {t ? (
            <>
              <p className="inline-flex items-center gap-1.5">
                <Icon name="sunrise" className="size-4 text-gold-300" />
                Sunrise At: {formatTime(t.sunrise)}
              </p>
              <p className="inline-flex items-center gap-1.5">
                <Icon name="sunset" className="size-4 text-gold-300" />
                Sunset At: {formatTime(t.sunset)}
              </p>
            </>
          ) : null}
          <PrayerTimesPopover rows={rows} dateLabel={dateLabel} />
        </div>

        <div className="flex shrink-0 items-center gap-x-5">
          <div className="hidden items-center gap-2 lg:flex">
            <span>Follow Us:</span>
            <SocialLinks size="sm" />
          </div>
          <a href={site.phone.href} className="hidden items-center gap-1.5 hover:text-gold-200 md:inline-flex">
            <Icon name="phone" className="size-4 text-gold-300" />
            {site.phone.label}
          </a>
          <a
            href={site.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 hover:text-gold-200 md:inline-flex"
          >
            <Icon name="whatsapp" className="size-4 text-gold-300" />
            <span className="sr-only">WhatsApp us (opens in a new tab)</span>
          </a>
          <a href={site.email.href} className="hidden items-center gap-1.5 hover:text-gold-200 xl:inline-flex">
            <Icon name="mail" className="size-4 text-gold-300" />
            {site.email.label}
          </a>
          <Link
            href={donationHref}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-gold-400 px-4 font-semibold text-pine-950 transition hover:bg-gold-300 hover:shadow-[0_0_0_4px_rgb(212_177_94/0.25)]"
          >
            <Icon name="heart" className="size-4" />
            Donation
          </Link>
        </div>
      </div>
    </div>
  );
}
