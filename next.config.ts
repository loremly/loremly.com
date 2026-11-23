import type { NextConfig } from "next";

/*
 * Vercel doesn't use .htaccess. Redirects and response headers live here instead.
 * HTTPS, compression and static caching are handled by Vercel automatically.
 */

const canonical = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.loremly.com");
// The other spelling of the domain (with/without www), which should redirect to the canonical one.
const altHost = canonical.hostname.startsWith("www.") ? canonical.hostname.slice(4) : `www.${canonical.hostname}`;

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
    ];
  },

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
