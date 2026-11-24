/**
 * Supported languages. Kept free of imports so next.config.ts can use it too.
 * English is the default and lives at the root ("/faq"); the others are prefixed ("/es/faq").
 */
export const LOCALES = ["en", "es", "pt", "fr", "de", "it", "ja", "zh", "ko", "id"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

/** Locales that get a URL prefix (everything except English). */
export const PREFIXED_LOCALES = LOCALES.filter((l) => l !== DEFAULT_LOCALE);

export const LANGUAGES: Record<
  Locale,
  {
    /** Name in its own language, shown in the language menu. */
    name: string;
    /** `<html lang>` and `hreflang` value. */
    hreflang: string;
    /** Open Graph locale. */
    og: string;
    /** Written in Latin script, so the share-image font can draw it. */
    latin: boolean;
  }
> = {
  en: { name: "English", hreflang: "en", og: "en_US", latin: true },
  es: { name: "Español", hreflang: "es", og: "es_ES", latin: true },
  pt: { name: "Português", hreflang: "pt", og: "pt_BR", latin: true },
  fr: { name: "Français", hreflang: "fr", og: "fr_FR", latin: true },
  de: { name: "Deutsch", hreflang: "de", og: "de_DE", latin: true },
  it: { name: "Italiano", hreflang: "it", og: "it_IT", latin: true },
  ja: { name: "日本語", hreflang: "ja", og: "ja_JP", latin: false },
  zh: { name: "简体中文", hreflang: "zh-Hans", og: "zh_CN", latin: false },
  ko: { name: "한국어", hreflang: "ko", og: "ko_KR", latin: false },
  id: { name: "Bahasa Indonesia", hreflang: "id", og: "id_ID", latin: true },
};

export const isLocale = (value: string): value is Locale => (LOCALES as readonly string[]).includes(value);
