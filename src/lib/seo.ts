import type { Metadata } from "next";
import { LANGUAGES, type Locale } from "@/i18n/locales";
import { isTranslatedPath, languageAlternates, localizePath } from "@/i18n/paths";
import { site } from "./site";

/** Separator between page name and site name in titles, e.g. "API Docs – Loremly". */
export const TITLE_SEPARATOR = " – ";

export const fullTitle = (title: string) => `${title}${TITLE_SEPARATOR}${site.name}`;

/**
 * Metadata for a page: <title>, description, canonical URL, links to the same page in
 * other languages (hreflang), and matching social-share (Open Graph / X) title and description.
 *
 * `path` is the English path ("/faq"); it is localized for `locale`.
 * `absoluteTitle` is used as-is (the homepage), instead of "Title – Loremly".
 * `ownImage`: the page has its own opengraph-image file, so don't add the fallback share image
 * (a share image set here would replace the file's).
 */
export function pageMetadata({
  title,
  description,
  path,
  locale = "en",
  absoluteTitle = false,
  ownImage = false,
}: {
  title: string;
  description: string;
  path: string;
  locale?: Locale;
  absoluteTitle?: boolean;
  ownImage?: boolean;
}): Metadata {
  const url = localizePath(locale, path);
  const shareTitle = absoluteTitle ? title : fullTitle(title);
  // Fallback share image: the language's main one. Pages with their own opengraph-image file override it.
  // (Leave the key out entirely when not needed: even `images: undefined` would hide the file's image.)
  const image = ownImage ? {} : { images: [{ url: `/${locale}/opengraph-image`, width: 1200, height: 630, alt: site.name }] };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      ...(isTranslatedPath(path) ? { languages: languageAlternates(path) } : {}),
    },
    // Page-level openGraph/twitter replace the layout's (no deep merge), so repeat the shared fields.
    openGraph: { type: "website", siteName: site.name, locale: LANGUAGES[locale].og, title: shareTitle, description, url, ...image },
    twitter: { card: "summary_large_image", title: shareTitle, description, ...image },
  };
}
