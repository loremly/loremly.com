import Link from "next/link";
import { JsonLd } from "./Faq";
import { site } from "@/lib/site";

export function PageHeader({
  title,
  intro,
  crumbs,
}: {
  title: React.ReactNode;
  intro?: string;
  crumbs: { href: string; label: string }[];
}) {
  const all = [{ href: "/", label: "Home" }, ...crumbs];
  return (
    <header className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `${site.url}${c.href}` })),
        }}
      />
      <nav aria-label="Breadcrumb">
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
