import { site } from "@/content/site";
import { Icon, type IconName } from "../icons";
import { cx } from "../ui";

export function SocialLinks({ size = "md", className }: { size?: "sm" | "md"; className?: string }) {
  return (
    <ul className={cx("flex items-center gap-2", className)}>
      {site.social.map((s) => (
        <li key={s.name}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cx(
              "grid place-items-center rounded-full border border-current/25 text-current transition-colors hover:border-gold-300 hover:bg-gold-400 hover:text-teal-950",
              size === "sm" ? "size-8" : "size-11",
            )}
          >
            <Icon name={s.icon as IconName} className={size === "sm" ? "size-3.5" : "size-4.5"} />
            <span className="sr-only">
              {s.name} (opens in a new tab)
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
