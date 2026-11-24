import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { localizePath } from "@/i18n/paths";
import { pageLocale, type LangParams } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { locale, t } = await pageLocale(params);
  return pageMetadata({ title: t.contactPage.title, description: t.contactPage.description, path: "/contact", locale });
}

const mailto = (subject?: string) =>
  `mailto:${site.contactEmail}${subject ? `?subject=${encodeURIComponent(`[Loremly] ${subject}`)}` : ""}`;

export default async function ContactPage({ params }: LangParams) {
  const { locale, t } = await pageLocale(params);
  const p = t.contactPage;
  return (
    <>
      <PageHeader locale={locale} title={p.title} intro={p.intro} crumbs={[{ href: "/contact", label: p.title }]} />

      <div className="mx-auto max-w-6xl space-y-10 px-4 pt-8 sm:px-6">
        <section aria-label={p.emailUs} className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <p className="text-sm font-medium text-muted">{p.emailUs}</p>
          <a href={mailto()} className="mt-1 inline-block text-2xl font-bold tracking-tight text-accent hover:underline sm:text-3xl">
            {site.contactEmail}
          </a>
        </section>

        <section aria-labelledby="topics-title">
          <h2 id="topics-title" className="text-xl font-bold tracking-tight">{p.topicsTitle}</h2>
          <p className="mt-1 text-muted">{p.topicsIntro}</p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-3">
            {p.topics.map((topic) => (
              <li key={topic.title}>
                <a href={mailto(topic.subject)} className="flex h-full flex-col rounded-2xl border border-border bg-surface p-5 transition hover:border-accent">
                  <h3 className="font-semibold">{topic.title}</h3>
                  <p className="mt-1 flex-1 text-[15px] text-muted">{topic.body}</p>
                  <span className="mt-4 text-sm font-medium text-accent">{p.writeToUs}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface-2 p-6">
            <h2 className="font-semibold">{p.quickTitle}</h2>
            <p className="mt-1 text-[15px] text-muted">{p.quickBody}</p>
            <Link href={localizePath(locale, "/faq")} className="mt-3 inline-block text-[15px] font-medium text-accent hover:underline">
              {p.readFaq}
            </Link>
          </div>
          <div className="rounded-2xl border border-border bg-surface-2 p-6">
            <h2 className="font-semibold">{p.bugTitle}</h2>
            <p className="mt-1 text-[15px] text-muted">{p.bugBody}</p>
          </div>
        </div>
      </div>
    </>
  );
}
