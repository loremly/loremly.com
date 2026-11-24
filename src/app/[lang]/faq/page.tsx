import type { Metadata } from "next";
import { Faq, JsonLd, faqJsonLd } from "@/components/Faq";
import { PageHeader } from "@/components/PageHeader";
import { Rich } from "@/i18n/Rich";
import { pageLocale, type LangParams } from "@/i18n/server";
import { FAQ_GROUPS, faqItems } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { locale, t } = await pageLocale(params);
  return pageMetadata({ title: t.faqPage.title, description: t.faqPage.description, path: "/faq", locale });
}

export default async function FaqPage({ params }: LangParams) {
  const { locale, t } = await pageLocale(params);
  const p = t.faqPage;
  const groups = FAQ_GROUPS.map((g) => ({ id: g.id, title: p.groups[g.id], items: faqItems(t, g.keys) }));
  const link = "text-accent underline underline-offset-2";

  return (
    <>
      <JsonLd data={faqJsonLd(groups.flatMap((g) => g.items))} />
      <PageHeader locale={locale} title={p.h1} intro={p.intro} crumbs={[{ href: "/faq", label: p.title }]} />

      {/* jump links */}
      <nav aria-label={p.topics} className="mx-auto mt-6 flex max-w-6xl flex-wrap gap-2 px-4 sm:px-6">
        {groups.map((g) => (
          <a
            key={g.id}
            href={`#${g.id}`}
            className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm text-muted transition hover:border-accent hover:text-accent"
          >
            {g.title} <span className="text-faint">{g.items.length}</span>
          </a>
        ))}
      </nav>

      <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <div className="max-w-3xl space-y-14">
          {groups.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-24">
              <h2 id={`${g.id}-title`} className="mb-5 text-2xl font-bold tracking-tight">
                {g.title}
              </h2>
              <Faq items={g.items} title={null} id={null} />
            </section>
          ))}

          <section className="rounded-2xl border border-border bg-surface-2 p-6">
            <h2 className="text-lg font-semibold">{p.stillTitle}</h2>
            <p className="mt-1 text-muted">
              <Rich
                text={p.stillBody}
                locale={locale}
                linkClass={link}
                vars={{ email: <a href={`mailto:${site.contactEmail}`} className={link}>{site.contactEmail}</a> }}
              />
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
