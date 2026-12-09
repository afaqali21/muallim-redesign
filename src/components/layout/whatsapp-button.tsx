import { site } from "@/content/site";
import { Icon } from "../icons";

/** Floating WhatsApp button shown on every page. */
export function WhatsAppButton() {
  return (
    <a
      href={site.whatsapp.href}
      target="_blank"
      rel="noopener noreferrer"
      className="btn fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-teal-900 text-gold-200 shadow-[0_18px_40px_-12px_rgb(6_36_33/0.7)] ring-1 ring-gold-400/60 hover:bg-teal-800 sm:right-6 sm:bottom-6"
    >
      <Icon name="whatsapp" className="size-7" />
      <span className="sr-only">Chat with us on WhatsApp (opens in a new tab)</span>
    </a>
  );
}
