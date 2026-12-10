import { site } from "@/content/site";
import { formatShort, getSlmccPrayerTimes } from "@/lib/prayer-times";
import { Container } from "../ui";

/** Thin utility bar: today's Harrow prayer times, phone and email. */
export async function TopBar() {
  const today = await getSlmccPrayerTimes();
  const t = today?.times;
  const rows = t
    ? [
        { name: "Fajr", time: t.fajr },
        { name: "Sunrise", time: t.sunrise },
        { name: "Dhuhr", time: t.dhuhr },
        { name: "Asr", time: t.asr },
        { name: "Maghrib", time: t.maghrib },
        { name: "Isha", time: t.isha },
      ]
    : [];

  return (
    <div className="border-b border-gold-400/20 bg-teal-950 text-[0.8125rem] text-teal-100">
      <Container className="flex flex-wrap items-center justify-between gap-x-7 gap-y-2 py-2.5">
        {rows.length ? (
          <div className="flex flex-wrap items-center gap-x-[22px] gap-y-1.5">
            <p className="text-[0.6875rem] font-semibold tracking-[0.14em] text-gold-200 uppercase">
              Today in Harrow
            </p>
            <dl className="contents">
              {rows.map((r) => (
                <div key={r.name} className="flex gap-1.5">
                  <dt>{r.name}</dt>
                  <dd className="font-semibold text-ivory tabular-nums">
                    <time dateTime={r.time}>{formatShort(r.time)}</time>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}
        <div className="hidden flex-wrap items-center gap-x-[22px] gap-y-1.5 sm:flex">
          <a href={site.phone.href} className="hover:text-gold-200">
            {site.phone.label}
          </a>
          <a href={site.email.href} className="hover:text-gold-200">
            {site.email.label}
          </a>
        </div>
      </Container>
    </div>
  );
}
