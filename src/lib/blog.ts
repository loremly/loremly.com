/**
 * Blog posts are Markdown files in content/blog/. Server-only (reads the file system at build time).
 *
 * Each file starts with a small header:
 *   ---
 *   title: How to add Lorem Ipsum in Word
 *   description: One or two sentences for search results and the blog list.
 *   date: 2026-11-20
 *   author: Loremly Team
 *   tag: Guide                      (optional, shown as a label; default "Guide")
 *   cover: /images/my-cover.jpg     (optional; default is a generated illustration)
 *   ---
 * The file name (without .md) is the URL: content/blog/my-post.md → /blog/my-post
 */
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { marked } from "marked";

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  tag: string;
  /** Cover image URL (1200 × 675). */
  cover: string;
  readingMinutes: number;
}

export interface Post extends PostMeta {
  html: string;
  /** Section headings (h2) for the "On this page" list. */
  toc: { id: string; text: string }[];
}

const DIR = path.join(process.cwd(), "content", "blog");
/** Default cover: a light, soft pastel illustration, with a different color per post. */
const defaultCover = (slug: string) => `/api/v1/photo?w=1200&h=675&seed=${encodeURIComponent(slug)}&type=illustration&style=soft`;

const slugify = (s: string) =>
  s
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z#0-9]+;/gi, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Give h2/h3 headings ids (for links and the contents list). */
function addHeadingIds(html: string) {
  const toc: Post["toc"] = [];
  const used = new Set<string>();
  const out = html.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_, level: string, inner: string) => {
    let id = slugify(inner) || "section";
    while (used.has(id)) id += "-2";
    used.add(id);
    if (level === "2") toc.push({ id, text: inner.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"') });
    return `<h${level} id="${id}">${inner}</h${level}>`;
  });
  return { html: out, toc };
}

function parse(file: string): Post {
  const raw = readFileSync(path.join(DIR, file), "utf8");
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) throw new Error(`content/blog/${file}: missing --- header`);
  const meta: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, "");
  }
  for (const key of ["title", "description", "date"]) {
    if (!meta[key]) throw new Error(`content/blog/${file}: missing "${key}" in header`);
  }
  const slug = file.replace(/\.md$/, "");
  const body = match[2].trim();
  const words = body.split(/\s+/).length;
  const { html, toc } = addHeadingIds(marked.parse(body, { async: false }) as string);
  return {
    slug,
    title: meta.title,
    description: meta.description,
    date: meta.date,
    author: meta.author || "Loremly Team",
    tag: meta.tag || "Guide",
    cover: meta.cover || defaultCover(slug),
    readingMinutes: Math.max(1, Math.round(words / 230)),
    html,
    toc,
  };
}

/** All posts, newest first. */
export function getPosts(): Post[] {
  let files: string[] = [];
  try {
    files = readdirSync(DIR).filter((f) => f.endsWith(".md"));
  } catch {
    return [];
  }
  return files.map(parse).sort((a, b) => b.date.localeCompare(a.date));
}

/** Summary fields only (no article body), e.g. for passing the list to the browser. */
export const toMeta = ({ slug, title, description, date, author, tag, cover, readingMinutes }: Post): PostMeta => ({
  slug,
  title,
  description,
  date,
  author,
  tag,
  cover,
  readingMinutes,
});

export function getPost(slug: string): Post | undefined {
  return getPosts().find((p) => p.slug === slug);
}

/** "November 16, 2026", or the same date in another language (`lang` is a BCP 47 tag such as "es" or "ja"). */
export const formatDate = (iso: string, lang = "en-US") =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
