import type { Metadata, Viewport } from "next";
import { Geist_Mono, Source_Sans_3 } from "next/font/google";
import { getDictionary } from "@/i18n/dictionaries";
import { I18nProvider } from "@/i18n/I18nProvider";
import { LANGUAGES, type Locale } from "@/i18n/locales";
import { localizePath } from "@/i18n/paths";
import { TITLE_SEPARATOR } from "@/lib/seo";
import { site } from "@/lib/site";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { ToastProvider } from "./Toast";
import "@/app/globals.css";

const sourceSans = Source_Sans_3({ variable: "--font-body", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

/** Site-wide metadata for a language. Pages add their own title, description and canonical URL. */
export function rootMetadata(locale: Locale): Metadata {
  const dict = getDictionary(locale);
  return {
    metadataBase: new URL(site.url),
    title: { default: dict.meta.title, template: `%s${TITLE_SEPARATOR}${site.name}` },
    description: dict.meta.description,
    applicationName: site.name,
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: LANGUAGES[locale].og,
      title: dict.meta.title,
      description: dict.meta.description,
      url: localizePath(locale, "/"),
    },
    twitter: { card: "summary_large_image", title: dict.meta.title, description: dict.meta.description },
    robots: { index: true, follow: true },
  };
}

export const rootViewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#111216" },
  ],
};

/** Sets the theme before first paint to avoid a flash of the wrong theme. */
const themeScript = `(function(){try{var t=localStorage.getItem('loremly:theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})()`;

/** <html> and <body> for every page: header, footer, toasts and the current language. */
export function RootShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const dict = getDictionary(locale);
  return (
    <html lang={LANGUAGES[locale].hreflang} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- App Router root layout (rendered by app/[lang] and app/(en)), not a Pages Router page */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${sourceSans.variable} ${geistMono.variable} min-h-dvh antialiased`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:shadow"
        >
          {dict.common.skipToContent}
        </a>
        <I18nProvider locale={locale} t={dict.ui}>
          <ToastProvider>
            <SiteHeader />
            <main id="main">{children}</main>
            <SiteFooter locale={locale} />
          </ToastProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
