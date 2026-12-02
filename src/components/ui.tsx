import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import type { SiteImage } from "@/content/images";
import { Icon, type IconName } from "./icons";

export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

const isExternal = (href: string) => /^https?:\/\//.test(href);

/* ---------------- Links & buttons ---------------- */

type Variant = "gold" | "pine" | "outline" | "light" | "link";

const variants: Record<Variant, string> = {
  gold: "bg-gold-400 text-pine-950 hover:bg-gold-300 shadow-sm shadow-gold-700/20",
  pine: "bg-pine-800 text-ivory hover:bg-pine-700",
  outline: "border-2 border-pine-800 text-pine-900 hover:bg-pine-800 hover:text-ivory",
  light: "border-2 border-ivory/70 text-ivory hover:bg-ivory hover:text-pine-900",
  link: "text-pine-800 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-pine-600 !px-0",
};

/** Accessible link that opens external URLs in a new tab and announces it. */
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

export function ButtonLink({
  href,
  variant = "pine",
  icon,
  children,
  srContext,
  className,
}: {
  href: string;
  variant?: Variant;
  icon?: IconName;
  children: ReactNode;
  /** Extra screen-reader text so repeated labels like "LEARN MORE" stay unambiguous. */
  srContext?: string;
  className?: string;
}) {
  return (
    <SmartLink
      href={href}
      className={cx(
        "group/btn inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold tracking-wide transition-[color,background-color,box-shadow,transform] duration-200 active:scale-[0.97]",
        variants[variant],
        className,
      )}
    >
      {icon ? <Icon name={icon} className="size-4 shrink-0" /> : null}
      <span>
        {children}
        {srContext ? <span className="sr-only"> {srContext}</span> : null}
      </span>
      {variant !== "link" && !icon ? <Icon name="arrowRight" className="size-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-1" /> : null}
    </SmartLink>
  );
}

/* ---------------- Layout ---------------- */

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>{children}</div>;
}

export function Section({
  id,
  className,
  children,
  tone = "ivory",
  labelledBy,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
  tone?: "ivory" | "sand" | "pine" | "white";
  labelledBy?: string;
}) {
  const tones = {
    ivory: "bg-ivory",
    sand: "bg-sand",
    white: "bg-white",
    pine: "bg-pine-900 text-ivory bg-geometric",
  };
  return (
    <section id={id} aria-labelledby={labelledBy} className={cx("py-16 sm:py-24", tones[tone], className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function Ornament({ className }: { className?: string }) {
  return <span aria-hidden className={cx("ornament block w-16", className)} />;
}

/* ---------------- Media ---------------- */

export function Illustration({
  image,
  className,
  priority,
  sizes = "(min-width: 1024px) 40vw, 100vw",
  rounded = "rounded-[var(--radius-card)]",
}: {
  image: SiteImage;
  className?: string;
  priority?: boolean;
  sizes?: string;
  rounded?: string;
}) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      preload={priority}
      fetchPriority={priority ? "high" : undefined}
      loading={priority ? "eager" : undefined}
      className={cx("h-auto w-full object-cover", rounded, className)}
    />
  );
}

export function MapEmbed({ src, title, className }: { src: string; title: string; className?: string }) {
  return (
    <div className={cx("overflow-hidden rounded-[var(--radius-card)] border border-pine-100 bg-pine-50", className)}>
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

/* ---------------- Content blocks ---------------- */

export function PageHeader({ title, intro }: { title: string; intro?: ReactNode }) {
  return (
    <div className="relative overflow-hidden bg-pine-900 text-ivory">
      <div aria-hidden className="bg-geometric motion-drift absolute inset-0 opacity-60" />
      <div
        aria-hidden
        className="absolute -right-32 -top-32 size-96 rounded-full bg-[radial-gradient(closest-side,rgb(201_162_75/0.22),transparent)]"
      />
      <Container className="relative py-14 sm:py-20">
        <nav aria-label="Breadcrumb" className="motion-fade-up mb-5 text-sm text-pine-200">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-gold-200">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-gold-200">
              {title}
            </li>
          </ol>
        </nav>
        <h1 className="motion-rise max-w-3xl text-4xl font-semibold tracking-tight text-ivory sm:text-5xl">{title}</h1>
        {intro ? <div style={{ ["--delay" as string]: "150ms" }} className="motion-fade-up mt-5 max-w-2xl text-lg leading-relaxed text-pine-100">{intro}</div> : null}
      </Container>
    </div>
  );
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cx(
        "rounded-[var(--radius-card)] border border-pine-100 bg-white p-6 shadow-sm shadow-pine-900/5 sm:p-8",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Icon + heading + value row (DAY / TIME / LOCATION). */
export function Fact({
  icon,
  label,
  children,
  as: Heading = "h3",
  tone = "light",
}: {
  icon: IconName;
  label: string;
  children: ReactNode;
  as?: "h2" | "h3" | "h4" | "p";
  tone?: "light" | "dark";
}) {
  return (
    <div className="flex gap-4">
      <span
        className={cx(
          "grid size-11 shrink-0 place-items-center rounded-full",
          tone === "light" ? "bg-pine-50 text-pine-700" : "bg-ivory/10 text-gold-200",
        )}
      >
        <Icon name={icon} className="size-5" />
      </span>
      <div>
        <Heading
          className={cx(
            "font-sans text-xs font-bold tracking-[0.14em] uppercase",
            tone === "light" ? "text-gold-700" : "text-gold-200",
          )}
        >
          {label}
        </Heading>
        <div className={cx("mt-1 leading-relaxed", tone === "light" ? "text-stone" : "text-pine-50")}>{children}</div>
      </div>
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
