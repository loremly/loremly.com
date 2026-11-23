import type { Metadata } from "next";
import { site } from "./site";

/** Separator between page name and site name in titles, e.g. "API Docs – Loremly". */
export const TITLE_SEPARATOR = " – ";

export const fullTitle = (title: string) => `${title}${TITLE_SEPARATOR}${site.name}`;

/**
 * Metadata for a page: <title>, description, canonical URL, and matching
 * social-share (Open Graph / X) title and description.
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    // Page-level openGraph/twitter replace the layout's (no deep merge), so repeat the shared fields.
    openGraph: { type: "website", siteName: site.name, title: fullTitle(title), description, url: path },
    twitter: { card: "summary_large_image", title: fullTitle(title), description },
  };
}
