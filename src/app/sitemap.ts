import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import { PRESETS } from "@/lib/presets";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${site.url}${path}`,
    lastModified: site.contentUpdated,
    changeFrequency: "monthly",
    priority,
  });
  return [
    page("", 1),
    page("/generators", 0.8),
    page("/placeholder-images", 0.9),
    ...PRESETS.map((p) => page(`/${p.slug}`, 0.8)),
    page("/docs", 0.7),
    page("/what-is-lorem-ipsum", 0.7),
    page("/faq", 0.6),
    page("/blog", 0.6),
    ...getPosts().map((p) => ({ ...page(`/blog/${p.slug}`, 0.6), lastModified: p.date })),
    page("/about", 0.5),
    page("/contact", 0.4),
    page("/privacy", 0.2),
    page("/terms", 0.2),
  ];
}
