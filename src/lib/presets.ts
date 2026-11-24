import type { LoremOptions } from "./lorem/options";

/** One-click presets shown above the generator. Labels are in the dictionaries (ui.quickPresets). */
export const QUICK_PRESETS: { id: "blog" | "meta" | "headline" | "bullets"; options: Partial<LoremOptions> }[] = [
  {
    id: "blog",
    options: { unit: "paragraphs", count: 5, length: "medium", format: "html", elements: ["headings", "emphasis", "links", "ul", "blockquote"] },
  },
  { id: "meta", options: { unit: "characters", count: 155 } },
  { id: "headline", options: { unit: "words", count: 7, startWith: false } },
  { id: "bullets", options: { unit: "lists", count: 5, startWith: false } },
];

export interface Preset {
  slug: string;
  /** Short badge shown on generator cards. */
  icon: string;
  options: Partial<LoremOptions>;
}

/**
 * Long-tail landing pages. Each one is a fully working, pre-configured generator.
 * Their text (titles, descriptions…) is in the dictionaries under `presets[slug]`.
 */
export const PRESETS: Preset[] = [
  {
    slug: "lorem-ipsum-paragraphs",
    icon: "¶",
    options: { unit: "paragraphs", count: 4 },
  },
  {
    slug: "lorem-ipsum-words",
    icon: "W",
    options: { unit: "words", count: 50 },
  },
  {
    slug: "lorem-ipsum-sentences",
    icon: "Aa",
    options: { unit: "sentences", count: 5 },
  },
  {
    slug: "lorem-ipsum-characters",
    icon: "#",
    options: { unit: "characters", count: 155 },
  },
  {
    slug: "lorem-ipsum-list",
    icon: "1.",
    options: { unit: "lists", count: 6, startWith: false },
  },
  {
    slug: "html-lorem-ipsum",
    icon: "</>",
    options: { unit: "paragraphs", count: 5, format: "html", elements: ["headings", "emphasis", "links", "ul", "ol", "blockquote", "code", "table"] },
  },
  {
    slug: "markdown-lorem-ipsum",
    icon: "MD",
    options: { unit: "paragraphs", count: 4, format: "markdown", elements: ["headings", "emphasis", "links", "ul", "code", "table"] },
  },
  {
    slug: "react-jsx-lorem-ipsum",
    icon: "JSX",
    options: { unit: "paragraphs", count: 3, format: "jsx", elements: ["headings", "emphasis", "ul"] },
  },
  {
    slug: "json-dummy-text",
    icon: "{ }",
    options: { unit: "sentences", count: 10, format: "json", startWith: false },
  },
  {
    slug: "english-placeholder-text",
    icon: "En",
    options: { flavor: "english", unit: "paragraphs", count: 3 },
  },
  {
    slug: "cicero-lorem-ipsum",
    icon: "Lat",
    options: { flavor: "cicero", unit: "paragraphs", count: 3 },
  },
  {
    slug: "corporate-ipsum",
    icon: "Biz",
    options: { flavor: "corporate", unit: "paragraphs", count: 3 },
  },
  {
    slug: "tech-ipsum",
    icon: "Dev",
    options: { flavor: "tech", unit: "paragraphs", count: 3 },
  },
  {
    slug: "food-ipsum",
    icon: "Eat",
    options: { flavor: "foodie", unit: "lists", count: 6, startWith: false },
  },
  {
    slug: "space-ipsum",
    icon: "★",
    options: { flavor: "space", unit: "paragraphs", count: 3 },
  },
  {
    slug: "custom-lorem-ipsum",
    icon: "Abc",
    options: {
      flavor: "custom",
      unit: "paragraphs",
      count: 3,
      customWords: "aurora canvas pixel orbit studio velvet harbor signal meadow lantern ember quartz",
    },
  },
];

export const getPreset = (slug: string) => PRESETS.find((p) => p.slug === slug);
