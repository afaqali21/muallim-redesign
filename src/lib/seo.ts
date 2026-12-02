import type { Metadata } from "next";

/**
 * Per-page SEO. Titles are copied exactly from the live site.
 * The live site has no meta descriptions, so none are set here; to add one,
 * pass `description` for that page.
 */
export function pageMetadata({
  title,
  path,
  description,
}: {
  title: string;
  path: `/${string}`;
  description?: string;
}): Metadata {
  return {
    title: { absolute: title },
    ...(description ? { description } : {}),
    alternates: { canonical: path },
    openGraph: {
      title,
      url: path,
      siteName: "Muallim Academy",
      locale: "en_GB",
      type: "website",
      ...(description ? { description } : {}),
    },
  };
}

/** Every public route, used by the sitemap and the URL checklist. */
export const routes = [
  "/",
  "/adults-quran-class/",
  "/adult-quran-class/",
  "/madrasa/",
  "/volunteering/",
  "/funeral-advice/",
  "/jummah-prayer/",
  "/register-now/",
  "/contact-us/",
  "/online-donation/",
] as const;
