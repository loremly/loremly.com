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
export const social: { id: "x" | "facebook" | "instagram" | "linkedin" | "github"; label: string; href: string }[] = [
  { id: "x", label: "Loremly on X", href: "#" },
  { id: "facebook", label: "Loremly on Facebook", href: "#" },
  { id: "instagram", label: "Loremly on Instagram", href: "#" },
  { id: "linkedin", label: "Loremly on LinkedIn", href: "#" },
  { id: "github", label: "Loremly on GitHub", href: "#" },
];

export const nav = [
  { href: "/", label: "Generator" },
  { href: "/placeholder-images", label: "Images" },
  { href: "/generators", label: "All Generators" },
  { href: "/docs", label: "API" },
  { href: "/what-is-lorem-ipsum", label: "What Is Lorem Ipsum?" },
  { href: "/blog", label: "Blog" },
];
