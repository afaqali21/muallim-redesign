import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Icon, type IconName } from "./icons";

export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

const isExternal = (href: string) => /^https?:\/\//.test(href);

/* ---------------- Links & buttons ---------------- */

/** Link that uses next/link for internal pages and opens external URLs in a new tab (and says so). */
export function SmartLink({ href, children, ...rest }: ComponentProps<"a"> & { href: string }) {
  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (href.startsWith("/")) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}

type Variant = "gold" | "ghost" | "outline" | "teal";

const variants: Record<Variant, string> = {
  /** Primary: shimmering gold. */
  gold: "gold font-bold text-ink",
  /** Secondary on dark backgrounds. */
  ghost: "border border-gold-200/50 font-semibold text-ivory hover:bg-gold-200/12 hover:text-[#fff3cf]",
  /** Secondary on light backgrounds. */
  outline: "border border-teal-900 font-bold text-teal-900 hover:bg-teal-900 hover:text-ivory",
  teal: "bg-teal-900 font-bold text-ivory hover:bg-teal-800",
};

export function Button({
  href,
  variant = "gold",
  size = "md",
  icon,
  arrow,
  children,
  srContext,
  className,
}: {
  href: string;
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  icon?: IconName;
  arrow?: boolean;
  children: ReactNode;
  /** Extra screen-reader text so repeated labels like "Learn more" stay unambiguous. */
  srContext?: string;
  className?: string;
}) {
  return (
    <SmartLink
      href={href}
      className={cx(
        "btn inline-flex items-center justify-center gap-2.5 rounded-full",
        size === "sm" && "min-h-11 px-6 text-sm",
        size === "md" && "min-h-12 px-6 text-[0.9375rem]",
        size === "lg" && "min-h-14 px-8 text-base",
        variants[variant],
        className,
      )}
    >
      {icon ? <Icon name={icon} className="size-[1.1em] shrink-0" /> : null}
      <span>
        {children}
        {srContext ? <span className="sr-only"> {srContext}</span> : null}
      </span>
      {arrow ? <Icon name="arrowRight" className="size-[1.1em] shrink-0" /> : null}
    </SmartLink>
  );
}

/** Bold gold-ink text link with an arrow ("Learn more →"). */
export function TextLink({ href, children, srContext, className }: { href: string; children: ReactNode; srContext?: string; className?: string }) {
  return (
    <SmartLink
      href={href}
      className={cx(
        "group inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-bold text-gold-700 hover:text-gold-800",
        className,
      )}
    >
      <span>
        {children}
        {srContext ? <span className="sr-only"> {srContext}</span> : null}
      </span>
      <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-1" />
    </SmartLink>
  );
}

/* ---------------- Layout ---------------- */

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("mx-auto w-full max-w-[1240px] px-6", className)}>{children}</div>;
}

export function Section({
  id,
  tone = "ivory",
  className,
  labelledBy,
  children,
}: {
  id?: string;
  tone?: "ivory" | "sand";
  className?: string;
  labelledBy?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cx("py-20 sm:py-28", tone === "sand" ? "bg-sand" : "bg-ivory", className)}
    >
      <Container>{children}</Container>
    </section>
  );
}

/** Small uppercase gold label above headings. */
export function Eyebrow({ className, children, dark }: { className?: string; children: ReactNode; dark?: boolean }) {
  return (
    <p
      className={cx(
        "text-xs font-bold tracking-[0.24em] uppercase",
        dark ? "text-gold-200" : "text-gold-700",
        className,
      )}
    >
      {children}
    </p>
  );
}

/** Eyebrow + large serif heading (+ optional intro), the design's section opener. */
export function SectionTitle({
  id,
  eyebrow,
  title,
  intro,
  center,
  className,
  as: Tag = "h2",
}: {
  id?: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  center?: boolean;
  className?: string;
  as?: "h2" | "h3";
}) {
  return (
    <div className={cx("rv max-w-[720px]", center && "mx-auto text-center", className)}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <Tag id={id} className="mt-4 text-[clamp(2.5rem,5vw,4rem)] leading-[1.02]">
        {title}
      </Tag>
      {intro ? <div className="mt-5 text-base leading-[1.7] text-muted sm:text-[1.0625rem]">{intro}</div> : null}
    </div>
  );
}

export function Card({
  className,
  children,
  dark,
  lift = true,
  as: Tag = "div",
}: {
  className?: string;
  children: ReactNode;
  dark?: boolean;
  lift?: boolean;
  as?: "div" | "article" | "li";
}) {
  return (
    <Tag
      className={cx(
        "rv rounded-3xl border p-7 sm:p-8",
        dark ? "border-teal-900 bg-teal-900 text-ivory" : "border-line bg-card",
        lift && "lift",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** Pill label, e.g. "Brothers only". */
export function Badge({ children, tone = "teal" }: { children: ReactNode; tone?: "teal" | "gold" | "ghost" }) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-semibold",
        tone === "teal" && "bg-teal-900 text-gold-200",
        tone === "gold" && "bg-gold-200 text-ink",
        tone === "ghost" && "border border-gold-200/40 text-gold-200",
      )}
    >
      {children}
    </span>
  );
}

/** Icon in a gold-outlined diamond + label + value. */
export function Fact({
  icon,
  label,
  children,
  dark,
}: {
  icon: IconName;
  label: string;
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="flex gap-4">
      <span
        className={cx(
          "grid size-11 shrink-0 place-items-center rounded-full border",
          dark ? "border-gold-200/40 text-gold-200" : "border-gold-400/70 bg-card text-gold-700",
        )}
      >
        <Icon name={icon} className="size-5" />
      </span>
      <div className="min-w-0">
        <p className={cx("text-xs font-bold tracking-[0.18em] uppercase", dark ? "text-gold-200" : "text-gold-700")}>
          {label}
        </p>
        <div className={cx("mt-1 leading-relaxed", dark ? "text-teal-100" : "text-ink")}>{children}</div>
      </div>
    </div>
  );
}

/** Google Map, loaded only when scrolled near. */
export function MapEmbed({ src, title, className }: { src: string; title: string; className?: string }) {
  return (
    <div className={cx("overflow-hidden rounded-3xl border border-line bg-sand", className)}>
      <iframe
        src={src}
        title={title}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block aspect-[4/3] h-full w-full sm:aspect-[16/10]"
      />
    </div>
  );
}

/** Render address-style lines with line breaks preserved. */
export function Lines({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((line, i) => (
        <span key={i} className="block">
          {line}
        </span>
      ))}
    </>
  );
}

/* ---------------- Islamic geometric motif ---------------- */

/** Two overlapping squares and a circle: the eight-point star used across the site. */
export function StarMark({ className, size = 44 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" aria-hidden className={className}>
      <g fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="9" y="9" width="26" height="26" />
        <rect x="9" y="9" width="26" height="26" transform="rotate(45 22 22)" />
        <circle cx="22" cy="22" r="6" />
      </g>
    </svg>
  );
}

/** Faint repeating girih lattice for dark backgrounds. */
export function GirihPattern({ id = "girih", className }: { id?: string; className?: string }) {
  return (
    <svg aria-hidden className={cx("pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]", className)}>
      <defs>
        <pattern id={id} width="96" height="96" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#e9cf8e" strokeWidth="1">
            <rect x="24" y="24" width="48" height="48" />
            <rect x="24" y="24" width="48" height="48" transform="rotate(45 48 48)" />
            <circle cx="48" cy="48" r="14" />
            <path d="M0 0L24 24M96 0L72 24M0 96L24 72M96 96L72 72" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** Large slowly-rotating star rosette (decorative, for dark panels). */
export function Rosette({ className, reverse, dense }: { className?: string; reverse?: boolean; dense?: boolean }) {
  return (
    <svg viewBox="0 0 400 400" aria-hidden className={cx(reverse ? "spinr" : "spin", "pointer-events-none absolute", className)}>
      <g fill="none" stroke="#e9cf8e" strokeWidth={dense ? 0.8 : 1}>
        <rect x="72" y="72" width="256" height="256" />
        <rect x="72" y="72" width="256" height="256" transform="rotate(45 200 200)" />
        {dense ? (
          <>
            <rect x="72" y="72" width="256" height="256" transform="rotate(22.5 200 200)" />
            <rect x="72" y="72" width="256" height="256" transform="rotate(67.5 200 200)" />
            <circle cx="200" cy="200" r="196" />
          </>
        ) : (
          <>
            <circle cx="200" cy="200" r="190" />
            <circle cx="200" cy="200" r="90" />
          </>
        )}
      </g>
    </svg>
  );
}

/** Rotating medallion with an Arabic word at its centre. */
export function Medallion({
  arabic,
  label,
  className,
  children,
}: {
  arabic: string;
  label: string;
  className?: string;
  /** Floating card(s) positioned over the medallion. */
  children?: ReactNode;
}) {
  return (
    <div className={cx("relative aspect-square w-full", className)}>
      <svg viewBox="0 0 400 400" aria-hidden className="spin absolute inset-0 h-full w-full">
        <g fill="none" stroke="#c9a45c" strokeWidth=".8" opacity=".75">
          <circle cx="200" cy="200" r="196" />
          <circle cx="200" cy="200" r="182" strokeDasharray="2 6" />
          <rect x="72" y="72" width="256" height="256" />
          <rect x="72" y="72" width="256" height="256" transform="rotate(45 200 200)" />
          <rect x="72" y="72" width="256" height="256" transform="rotate(22.5 200 200)" opacity=".5" />
          <rect x="72" y="72" width="256" height="256" transform="rotate(67.5 200 200)" opacity=".5" />
        </g>
      </svg>
      <svg viewBox="0 0 400 400" aria-hidden className="spinr absolute inset-0 h-full w-full">
        <g fill="none" stroke="#e9cf8e" strokeWidth="1">
          <circle cx="200" cy="200" r="128" />
          <rect x="120" y="120" width="160" height="160" />
          <rect x="120" y="120" width="160" height="160" transform="rotate(45 200 200)" />
        </g>
      </svg>
      <div className="absolute inset-[27%] flex flex-col items-center justify-center rounded-full bg-[radial-gradient(circle_at_50%_40%,#135a51,#072a26)] text-center shadow-[0_0_80px_rgb(233_207_142/0.25),inset_0_0_0_1px_rgb(233_207_142/0.4)]">
        <span
          lang="ar"
          dir="rtl"
          className={cx(
            "px-3 font-arabic leading-[1.15] text-gold-200",
            // Long phrases (e.g. Inna lillahi…) get a smaller size so they fit the disc.
            arabic.length > 14 ? "text-[clamp(1rem,1.9vw,1.5rem)] leading-[1.5]" : "text-[clamp(1.75rem,4.6vw,4.25rem)]",
          )}
        >
          {arabic}
        </span>
        <span className="mt-1.5 text-[0.6875rem] tracking-[0.3em] text-teal-100 uppercase">{label}</span>
      </div>
      {children}
    </div>
  );
}

/** Curved arch edge at the bottom of dark heroes, flowing into the ivory body. */
export function ArchEdge({ fill = "#f6f1e7" }: { fill?: string }) {
  return (
    <svg
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden
      className="absolute bottom-[-1px] left-0 block h-12 w-full sm:h-20"
    >
      <path d="M0 80V40Q720 -40 1440 40V80Z" fill={fill} />
    </svg>
  );
}
