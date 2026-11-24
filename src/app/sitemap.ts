import type { MetadataRoute } from "next";
import { LOCALES } from "@/i18n/locales";
import { languageAlternates, localizePath } from "@/i18n/paths";
import { getPosts } from "@/lib/blog";
import { PRESETS } from "@/lib/presets";
import { site } from "@/lib/site";

type Entry = MetadataRoute.Sitemap[number];

const absolute = (path: string) => `${site.url}${path === "/" ? "" : path}`;

const entry = (path: string, priority: number, lastModified: string = site.contentUpdated): Entry => ({
  url: absolute(path),
  lastModified,
  changeFrequency: "monthly",
  priority,
});

/** One entry per language, each listing all its translations (hreflang). */
function translated(path: string, priority: number): Entry[] {
  const languages = Object.fromEntries(Object.entries(languageAlternates(path)).map(([lang, p]) => [lang, absolute(p)]));
  return LOCALES.map((locale) => ({ ...entry(localizePath(locale, path), priority), alternates: { languages } }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...translated("/", 1),
    ...translated("/generators", 0.8),
    ...translated("/placeholder-images", 0.9),
    ...PRESETS.flatMap((p) => translated(`/${p.slug}`, 0.8)),
    ...translated("/what-is-lorem-ipsum", 0.7),
    ...translated("/faq", 0.6),
    ...translated("/about", 0.5),
    ...translated("/contact", 0.4),
    // English only
    entry("/docs", 0.7),
    entry("/blog", 0.6),
    ...getPosts().map((p) => entry(`/blog/${p.slug}`, 0.6, p.date)),
    entry("/privacy", 0.2),
    entry("/terms", 0.2),
  ];
}
