import type { ReactNode } from "react";
import { fees, subjects, terms } from "@/content/programmes";
import { Icon, type IconName } from "./icons";
import { Card, Eyebrow, Fact, Lines, MapEmbed, Rosette, cx } from "./ui";

/** The five subject cards (homepage and Madrasa page). The Quran card is dark, as in the design. */
export function SubjectGrid({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <ul className="grid gap-[18px] [grid-template-columns:repeat(auto-fit,minmax(210px,1fr))]">
      {subjects.map((s) => {
        const dark = s.n === "02";
        return (
          <Card as="li" key={s.n} dark={dark} className="flex min-h-[220px] flex-col !px-[26px] sm:min-h-[300px] !py-[30px]">
            <div className="flex items-center justify-between">
              <span className={cx("text-[0.8125rem] font-bold", dark ? "text-gold-200" : "text-gold-700")}>{s.n}</span>
              <span lang="ar" dir="rtl" className={cx("font-arabic text-[2.125rem]", dark ? "text-gold-200" : "text-teal-900")}>
                {s.arabic}
              </span>
            </div>
            <H className={cx("mt-auto pt-10 text-[2rem]", dark && "text-ivory")}>{s.name}</H>
            <p className={cx("mt-2 text-sm leading-relaxed", dark ? "text-teal-100" : "text-muted")}>{s.text}</p>
          </Card>
        );
      })}
    </ul>
  );
}

/** Fees per term and per year. */
export function FeesTable({ compact }: { compact?: boolean }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-card">
      <table className="w-full text-left">
        <caption className="sr-only">Madrasa fees per term and per year</caption>
        <thead>
          <tr className="bg-teal-900 text-ivory">
            <th scope="col" className={cx("font-sans text-xs font-bold tracking-[0.16em] uppercase", compact ? "px-4 py-3" : "px-6 py-4")}>
              Children
            </th>
            <th scope="col" className={cx("text-right font-sans text-xs font-bold tracking-[0.16em] uppercase", compact ? "px-4 py-3" : "px-6 py-4")}>
              Per term
            </th>
            <th scope="col" className={cx("text-right font-sans text-xs font-bold tracking-[0.16em] text-gold-200 uppercase", compact ? "px-4 py-3" : "px-6 py-4")}>
              Per year
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {fees.map((f) => (
            <tr key={f.label}>
              <th scope="row" className={cx("font-medium text-muted", compact ? "px-4 py-3" : "px-6 py-5")}>
                {f.label}
              </th>
              <td className={cx("text-right font-display font-semibold text-teal-900 tabular-nums", compact ? "px-4 py-3 text-xl" : "px-6 py-5 text-2xl")}>
                {f.term}
              </td>
              <td className={cx("text-right font-display font-bold text-gold-700 tabular-nums", compact ? "px-4 py-3 text-xl" : "px-6 py-5 text-2xl")}>
                {f.year}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Term start dates as a horizontal (stacked on mobile) timeline. */
export function TermTimeline({ compact }: { compact?: boolean }) {
  return (
    <ol className={cx("relative grid gap-6", !compact && "sm:grid-cols-3 sm:gap-4")}>
      {!compact ? (
        <span aria-hidden className="absolute top-[22px] right-[16%] left-[16%] hidden h-px bg-gold-400/60 sm:block" />
      ) : null}
      {terms.map((t, i) => (
        <li key={t.name} className={cx("relative flex gap-4", !compact && "sm:flex-col sm:items-center sm:text-center")}>
          <span className="relative grid size-11 shrink-0 place-items-center rounded-full border border-gold-400 bg-ivory font-display text-xl font-bold text-teal-900">
            {i + 1}
          </span>
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-gold-700 uppercase">{t.name}</p>
            <p className={cx("font-display font-semibold text-teal-900", compact ? "text-2xl" : "mt-1 text-3xl")}>
              Starts {t.starts}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Dark rounded panel with a rotating rosette, for calls to action. */
export function CtaPanel({
  eyebrow,
  title,
  children,
  actions,
  footnote,
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  actions: ReactNode;
  footnote?: ReactNode;
  id?: string;
}) {
  return (
    <div className="rv relative overflow-hidden rounded-[36px] bg-panel px-6 py-16 text-center text-ivory sm:px-14 sm:py-20">
      <Rosette reverse dense className="top-1/2 left-1/2 -mt-[320px] -ml-[320px] size-[640px] opacity-10" />
      <Eyebrow dark className="relative">
        {eyebrow}
      </Eyebrow>
      <h2 id={id} className="relative mx-auto mt-[18px] max-w-[820px] text-[clamp(2.5rem,5.4vw,4.5rem)] leading-none text-ivory">
        {title}
      </h2>
      {children ? (
        <div className="relative mx-auto mt-[22px] max-w-[560px] text-[1.0625rem] leading-[1.7] text-teal-100">{children}</div>
      ) : null}
      <div className="relative mt-9 flex flex-wrap justify-center gap-3.5">{actions}</div>
      {footnote ? <div className="relative mt-7 text-[0.8125rem] text-teal-200">{footnote}</div> : null}
    </div>
  );
}

/** Address card with an optional note and a lazy-loaded map. */
export function LocationCard({
  heading,
  lines,
  map,
  note,
  label = "Address",
  icon = "pin",
  headingLevel = "h3",
  className,
}: {
  heading: string;
  lines: readonly string[];
  map: string;
  note?: ReactNode;
  label?: string;
  icon?: IconName;
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  const H = headingLevel;
  return (
    <Card lift={false} className={cx("flex flex-col !p-5 sm:!p-6", className)}>
      <H className="px-1 text-[1.75rem] leading-tight">{heading}</H>
      <div className="mt-4 px-1">
        <Fact icon={icon} label={label}>
          <address className="not-italic">
            <Lines lines={lines} />
          </address>
        </Fact>
      </div>
      {note ? <div className="mt-4 px-1 text-sm leading-relaxed text-muted">{note}</div> : null}
      <MapEmbed src={map} title={`Map: ${heading}`} className="mt-6" />
    </Card>
  );
}

/** Row of small icon + text tiles (key facts strip). */
export function FactStrip({ items }: { items: { icon: IconName; label: string; value: ReactNode }[] }) {
  return (
    <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
      {items.map((it) => (
        <li key={it.label} className="flex gap-4 bg-card p-6">
          <span className="grid size-11 shrink-0 place-items-center rounded-full border border-gold-400/70 text-gold-700">
            <Icon name={it.icon} className="size-5" />
          </span>
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-gold-700 uppercase">{it.label}</p>
            <p className="mt-1 font-display text-xl leading-snug font-semibold text-teal-900">{it.value}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
