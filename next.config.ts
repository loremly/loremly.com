import type { NextConfig } from "next";
import { PREFIXED_LOCALES } from "./src/i18n/locales";

/*
 * Vercel doesn't use .htaccess. Redirects and response headers live here instead.
 * HTTPS, compression and static caching are handled by Vercel automatically.
 */

const canonical = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.loremly.com");
// The other spelling of the domain (with/without www), which should redirect to the canonical one.
const altHost = canonical.hostname.startsWith("www.") ? canonical.hostname.slice(4) : `www.${canonical.hostname}`;

// Language prefixes ("es|pt|fr|…"). English has no prefix.
const prefixed = PREFIXED_LOCALES.join("|");
// Sections that exist in English only (app/(en)). Their dynamic pages, like /blog/[slug],
// are matched after rewrites, so they must be left out of the English rewrite below.
const ENGLISH_ONLY = ["blog", "docs", "privacy", "terms"].join("|");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Don't let other sites put Loremly pages in an iframe (clickjacking protection).
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

const nextConfig: NextConfig = {
  // Set STANDALONE=1 to build a self-contained server (Docker / testing the deploy bundle).
  output: process.env.STANDALONE ? "standalone" : undefined,

  experimental: {
    // app/global-not-found.tsx: the 404 page for URLs that match no route. Needed because the
    // site has two root layouts (app/[lang] and app/(en)), so there is no single layout to use.
    globalNotFound: true,
  },

  outputFileTracingIncludes: {
    "/api/v1/photo": [
      // The photo API reads the CC0 photo library from disk.
      "./data/photos/**/*",
      // sharp loads its native binary via a computed path that file tracing can't see,
      // so ship the Linux x64 builds explicitly (Vercel runs on Linux x64).
      "./node_modules/@img/sharp-linux-x64/**/*",
      "./node_modules/@img/sharp-libvips-linux-x64/**/*",
    ],
  },

  async redirects() {
    return [
      // Backup for the Vercel domain setting: loremly.com/... → https://www.loremly.com/... (or the reverse).
      {
        source: "/:path*",
        has: [{ type: "host", value: altHost }],
        destination: `${canonical.origin}/:path*`,
        permanent: true,
      },
      // Addresses from the old site.
      { source: "/index.html", destination: "/", permanent: true },
      // API docs moved from /developers to /docs.
      { source: "/developers", destination: "/docs", permanent: true },
      { source: "/assets/loremly-preview.png", destination: "/opengraph-image", permanent: true },
      // English pages have no /en prefix. (Share images keep it: their URLs are generated with it.)
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path((?!.*opengraph-image).*)", destination: "/:path", permanent: true },
    ];
  },

  /*
   * Translated pages live in app/[lang]. English is served without a prefix:
   * "/faq" is answered by "/en/faq" behind the scenes, while "/es/faq" goes straight to it.
   * English-only pages (blog, docs, legal), the API and static files match before these rules.
   */
  async rewrites() {
    return [
      { source: "/", destination: "/en" },
      { source: `/:path((?!(?:${prefixed}|${ENGLISH_ONLY}|en|api|_next)(?:/|$)).+)`, destination: "/en/:path" },
    ];
  },

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
