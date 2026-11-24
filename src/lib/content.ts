import type { FaqItem } from "@/components/Faq";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * Which FAQ questions appear where. The questions and answers themselves are in the
 * dictionaries (`faq.*`), so every language shows the same set.
 */
export type FaqKey = keyof Dictionary["faq"];

export const HOME_FAQ: FaqKey[] = [
  "whatIs",
  "meaning",
  "why",
  "free",
  "commercial",
  "paragraphWords",
  "exact",
  "htmlMarkdown",
  "wordDocs",
  "alternative",
  "server",
  "api",
];

export const IMAGE_FAQ: FaqKey[] = ["imageWhat", "imageSource", "imageSame", "imageOwnText", "imageUse", "imageSizes"];

/** All questions, grouped, for the /faq page. Group titles are in `faqPage.groups`. */
export const FAQ_GROUPS: { id: keyof Dictionary["faqPage"]["groups"]; keys: FaqKey[] }[] = [
  { id: "general", keys: ["whatIs", "meaning", "why", "whoFor", "free", "commercial"] },
  { id: "text", keys: ["paragraphWords", "exact", "htmlMarkdown", "wordDocs", "alternative"] },
  { id: "images", keys: IMAGE_FAQ },
  { id: "api", keys: ["api", "apiKey", "apiCors", "apiSeed", "apiLimits"] },
  { id: "privacy", keys: ["server", "account", "cookies"] },
];

/** Look up FAQ items in a language. */
export const faqItems = (dict: Dictionary, keys: FaqKey[]): FaqItem[] => keys.map((k) => dict.faq[k]);
