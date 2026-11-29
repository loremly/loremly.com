export const site = {
  name: "Loremly",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.loremly.com").replace(/\/$/, ""),
  title: "Lorem Ipsum Generator – Loremly",
  description:
    "Generate lorem ipsum and placeholder text by paragraphs, sentences, words, list items or exact characters. Export to HTML, Markdown, JSON or JSX, pick a theme, share a link, or use the free API.",
  // TODO: replace with the real contact address before launch.
  contactEmail: "hello@loremly.com",
  /**
   * Date the site's content last changed meaningfully (used as <lastmod> in the sitemap).
   * Update it when you change page content. Don't use the build time: search engines
   * ignore lastmod values that change on every deploy.
   */
  contentUpdated: "2026-11-23",
};

/**
 * Social profiles shown in the footer.
 * TODO: replace each "#" with the real profile URL before launch.
 * Remove a line to hide that icon.
 */
export const social: { id: "x" | "facebook" | "instagram" | "linkedin" | "github"; network: string; href: string }[] = [
  { id: "x", network: "X", href: "#" },
  { id: "facebook", network: "Facebook", href: "#" },
  { id: "instagram", network: "Instagram", href: "#" },
  { id: "linkedin", network: "LinkedIn", href: "#" },
  { id: "github", network: "GitHub", href: "https://github.com/loremly/loremly" },
];

/** Main menu. Labels are in the dictionaries (ui.nav). Paths are English; they get localized when shown. */
export const nav = [
  { href: "/", key: "generator" },
  { href: "/placeholder-images", key: "images" },
  { href: "/generators", key: "allGenerators" },
  { href: "/docs", key: "api" },
  { href: "/what-is-lorem-ipsum", key: "whatIs" },
  { href: "/blog", key: "blog" },
] as const;
