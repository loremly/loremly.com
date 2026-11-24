import type { Locale } from "../locales";
import de from "./de";
import en, { type Dictionary } from "./en";
import es from "./es";
import fr from "./fr";
import id from "./id";
import it from "./it";
import ja from "./ja";
import ko from "./ko";
import pt from "./pt";
import zh from "./zh";

/** Server-side only: client components get just `dict.ui` through <I18nProvider>. */
const DICTIONARIES: Record<Locale, Dictionary> = { en, es, pt, fr, de, it, ja, zh, ko, id };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}

export type { Dictionary };
export type UiStrings = Dictionary["ui"];
