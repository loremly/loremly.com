import Link from "next/link";
import { getDictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locales";
import { localizePath } from "@/i18n/paths";
import { site } from "@/lib/site";
import { JsonLd } from "./Faq";

/** Breadcrumb, page title and intro. Crumb hrefs are English paths; they get localized. */
export function PageHeader({
  title,
  intro,
  crumbs,
  locale = "en",
}: {
  title: React.ReactNode;
  intro?: string;
  crumbs: { href: string; label: string }[];
  locale?: Locale;
}) {
  const t = getDictionary(locale);
  const all = [{ href: "/", label: t.common.home }, ...crumbs].map((c) => ({ ...c, href: localizePath(locale, c.href) }));
  return (
    <header className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `${site.url}${c.href}` })),
        }}
      />
      <nav aria-label={t.common.breadcrumb}>
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
          {all.map((c, i) => (
            <li key={c.href} className="flex items-center gap-1.5">
              {i > 0 && <span aria-hidden className="text-faint">/</span>}
              {i === all.length - 1 ? (
                <span aria-current="page" className="text-text">{c.label}</span>
              ) : (
                <Link href={c.href} className="hover:text-accent">{c.label}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">{title}</h1>
      {intro && <p className="mt-3 max-w-2xl text-lg leading-relaxed text-pretty text-muted">{intro}</p>}
    </header>
  );
}
