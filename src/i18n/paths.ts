import { PRESETS } from "@/lib/presets";
import { DEFAULT_LOCALE, LOCALES, LANGUAGES, isLocale, type Locale } from "./locales";

/** Pages translated into every language. The blog, docs and legal pages are English only. */
const TRANSLATED = new Set([
  "/",
  "/generators",
  "/placeholder-images",
  "/what-is-lorem-ipsum",
  "/faq",
  "/about",
  "/contact",
  ...PRESETS.map((p) => `/${p.slug}`),
]);

export const isTranslatedPath = (path: string) => TRANSLATED.has(path);

/**
 * The URL of an English path in another language.
 * localizePath("es", "/faq") → "/es/faq"; English-only pages ("/docs#image") stay as they are.
 */
export function localizePath(locale: Locale, href: string): string {
  const [, path = "", rest = ""] = href.match(/^([^?#]*)(.*)$/) ?? [];
  if (locale === DEFAULT_LOCALE || !isTranslatedPath(path)) return href;
  return `/${locale}${path === "/" ? "" : path}${rest}`;
}

/** Split a browser path into its language and the English path: "/es/faq" → { locale: "es", path: "/faq" }. */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const first = pathname.split("/")[1] ?? "";
  if (isLocale(first) && first !== DEFAULT_LOCALE) {
    return { locale: first, path: pathname.slice(first.length + 1) || "/" };
  }
  return { locale: DEFAULT_LOCALE, path: pathname || "/" };
}

/** hreflang alternates for a translated page, for <link rel="alternate"> and the sitemap. */
export function languageAlternates(path: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const l of LOCALES) out[LANGUAGES[l].hreflang] = localizePath(l, path);
  out["x-default"] = path;
  return out;
}
