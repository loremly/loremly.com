"use client";

import { createContext, useContext } from "react";
import type { UiStrings } from "./dictionaries";
import type { Locale } from "./locales";

const I18nContext = createContext<{ locale: Locale; t: UiStrings } | null>(null);

/** Gives client components the current language and its interface strings. */
export function I18nProvider({ locale, t, children }: { locale: Locale; t: UiStrings; children: React.ReactNode }) {
  return <I18nContext.Provider value={{ locale, t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside <I18nProvider>");
  return value;
}
