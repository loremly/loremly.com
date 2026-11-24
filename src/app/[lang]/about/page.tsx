import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Blocks } from "@/i18n/Rich";
import { pageLocale, type LangParams } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { locale, t } = await pageLocale(params);
  return pageMetadata({ title: t.aboutPage.metaTitle, description: t.aboutPage.description, path: "/about", locale });
}

export default async function AboutPage({ params }: LangParams) {
  const { locale, t } = await pageLocale(params);
  const p = t.aboutPage;
  return (
    <>
      <PageHeader locale={locale} title={p.title} intro={p.intro} crumbs={[{ href: "/about", label: p.metaTitle }]} />
      <article className="content-prose mx-auto max-w-3xl px-4 pt-8 sm:px-6">
        <Blocks
          blocks={p.body}
          locale={locale}
          vars={{ email: <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> }}
        />
      </article>
    </>
  );
}
