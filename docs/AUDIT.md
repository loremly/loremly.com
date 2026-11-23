# Loremly: audit, competitor review and rebuild plan

## 1. Audit of the current loremly.com (Nov 2026)

The live site is one hand-written HTML page: inline CSS and about 120 lines of inline JS, with no framework, no other pages and no analytics.

### Functional bugs (verified in the page source)

| # | Issue | Impact |
|---|-------|--------|
| 1 | The word bank has only **69 words**, and every sentence is exactly **12 words**. | Text looks robotic and repetitive. |
| 2 | "Bold/Italic" wraps the **whole paragraph** in `<b>`, and no italic exists. | The toggle does nothing useful. |
| 3 | "Headers" produce `<h3>` from the **first 20 characters of the paragraph, plus "Loremly"**, which cuts words mid-word. | Output is broken. |
| 4 | Lists, quotes and code are **hard-coded** ("Item one", `console.log("Hello")`) and repeated in **every** paragraph. | Output is unusable for testing. |
| 5 | Inline links produce `<a href="#">Learn more</a>` in every paragraph. | Repetitive. |
| 6 | "Start with Lorem Ipsum" **prepends** "Lorem ipsum dolor sit amet." to random text instead of using the standard opener. | Output is non-standard. |
| 7 | "Custom Text" mode only **shuffles the user's own words**, and outputs one shuffled sentence per paragraph. | The feature barely works. |
| 8 | Custom words go into `innerHTML` **unescaped**. | Self-XSS / HTML injection. |
| 9 | Copy uses `alert()` pop-ups. | Poor UX. |
| 10 | There is no word, sentence or character mode, no download, and no format choice. | Missing core features that competitors have. |

### UX, design and trust issues
- The marketing copy promises **downloads, multiple languages, word counts, integrations and "save for later"**. None of these exist. This is the biggest trust problem.
- Stray debug text **"(100 words)"** is visible on the page.
- **Privacy Policy and Terms links point to `#`.** There are no real legal pages.
- The page uses Georgia serif, with a "Soft Grey" theme that is almost identical to Light and has an unlabeled theme switcher.
- About 800 words of SEO copy repeat the same three claims across five sections.
- The output box has a fixed 540px height, there are no keyboard shortcuts, and there are no accessibility labels.

### SEO issues
- There is **one URL** for the whole site, so there are no landing pages for "html lorem ipsum", "lorem ipsum words" and similar searches.
- The site has no JSON-LD, sitemap, robots.txt, canonical URL or FAQ.
- `og:image` points to `/assets/loremly-preview.png`, which was not verified to exist.
- The `meta keywords` tag lists about 25 keywords (search engines ignore it).
- The tool output is rendered **only by JavaScript**, so crawlers see "Lorem Ipsum Custom Text" and an empty box.

## 2. Competitor landscape

> This summary comes from public knowledge of these well-established tools and a quick web search. Feature details were not re-verified against each live site, so re-check them before quoting any in marketing.

| Competitor | Strengths | Gaps Loremly can exploit |
|---|---|---|
| **lipsum.com** | Oldest and most-linked, with huge domain authority. Generates paragraphs, words, bytes and lists. Many translated versions. | Dated 2000s UI, ad-heavy, no HTML or Markdown output, no API, no dark mode. |
| **loremipsum.io** | Strong SEO content, many generator pages, browser and design-tool extensions. | Basic output options and ad-supported. |
| **Blind Text Generator** | Several source texts and languages, font and size preview. | No structured HTML elements, API or reproducible output. |
| **loripsum.net** | Simple API with HTML options (headers, lists, code, links). | API only, with a minimal UI. |
| **md-lipsum / npm `lorem-ipsum`** | Developer favourites (Markdown API, npm package). | No consumer UI. |
| **Themed ipsums** (bacon, hipster, cupcake…) | Fun and very shareable. | Each offers a single theme. |
| **Big-brand tool pages** (Mailchimp, WebsitePlanet…) | Domain authority. | Thin tools that exist mainly for lead generation. |

**Takeaway:** no competitor combines a modern UI, *all* units including exact characters, rich structured HTML, Markdown, JSON and JSX, themed and readable styles, reproducible seeds, and a free CORS API. That combination is how Loremly becomes #1.

## 3. What the rebuild delivers (this repo)

*Updated to match the current site.*

**Text generator**
- 5 units: paragraphs, sentences, **exact** words, list items, and **exact** characters (always ends cleanly).
- 8 styles: Classic Latin (a word bank of about 200 words), Cicero original, **Readable English** (grammar-based), Corporate, Tech, Foodie, Space, and Custom words.
- 5 formats: plain text, semantic HTML, Markdown, JSON (string array or block tree), and JSX.
- 8 rich elements under "More options", placed realistically: H2/H3, bold/italic, links, ul, ol, blockquote, code block, table.
- **Seeded and deterministic**, so share links reproduce the exact text.
- Copy as **formatted text** (Docs, Notion) *and* source (code editors), plus download and share.
- 4 quick-start presets: Blog post, Meta description (155 chars), Headline, Bullet list.
- Word and character counts, a ⌘/Ctrl+Enter shortcut for new text, dark mode with no flash, and remembered settings.
- All output is HTML-escaped, which fixes the XSS issue.

**Placeholder images** (`/placeholder-images`)
- **Photo:** 97 self-hosted CC0 / public-domain photos in 8 categories, cropped to any size, with black & white, blur, and JPG/WebP/PNG output.
- **Illustration:** generated landscapes, gradients, waves and shapes (also as SVG).
- **Solid color:** custom colors and label, as SVG or PNG.
- No third-party image service is used at runtime.

**Platform, SEO and brand**
- Next.js 15 App Router and Tailwind v4. Pages are static; only the three API routes run on demand.
- **16 long-tail generator pages** (`/html-lorem-ipsum`, `/lorem-ipsum-words`, `/corporate-ipsum`…), each a working pre-configured tool, server-rendered with real text.
- API docs, a "What is Lorem Ipsum?" article, About, and Privacy and Terms pages.
- JSON-LD (WebApplication, FAQPage, BreadcrumbList), sitemap.xml, robots.txt, canonical URLs, per-page share images, a web manifest and icons.
- **Free REST API:** `/api/v1/lorem` (text), `/api/v1/photo` (photos and illustrations), `/api/v1/image` (solid colors). CORS-enabled, and seeded responses are cached at the edge.
- **Private brand / media kit** in `brand-kit/` (not on the website): logos, icons, colors, fonts, usage rules and descriptions, plus a zip for partners.
- Security headers and redirects in `next.config.ts` (Vercel doesn't use `.htaccess`).

## 4. Roadmap to #1 (next steps)

1. **Launch:** follow [GO-LIVE.md](GO-LIVE.md), covering placeholders, legal review, domain switch, Search Console and API rate limiting.
2. **Analytics:** add privacy-friendly analytics (for example Vercel Web Analytics) and update the privacy policy to match.
3. **Distribution:** build a Figma plugin, a VS Code extension, a Chrome extension and an npm package (`@loremly/core`) from `src/lib/lorem`. Competitors get much of their traffic from these.
4. **i18n:** add localized UI and pages (es, de, fr, pt, ja), plus non-Latin script word banks (Cyrillic, Greek, Arabic, CJK) for RTL and CJK layout testing.
5. **More tools under the same brand:** fake names and addresses (JSON) and a character counter. Each one adds internal links and topical authority. ~~Placeholder image generator~~ is done.
6. **Content:** "lorem ipsum in Figma / Word / VS Code / WordPress" how-to articles that target high-volume searches.
7. **Tests:** add the 2,400-combination text test as a Vitest suite and Playwright end-to-end tests to CI.
8. **Photo library:** grow categories (especially animals and food) with more reviewed CC0 photos.
