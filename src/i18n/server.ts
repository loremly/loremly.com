import { notFound } from "next/navigation";
import { getDictionary } from "./dictionaries";
import { isLocale, type Locale } from "./locales";

export type LangParams = { params: Promise<{ lang: string }> };

/** The language of a page under app/[lang], plus its dictionary. */
export async function pageLocale(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale: Locale = lang;
  return { locale, t: getDictionary(locale) };
}
