import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Blocks } from "@/i18n/Rich";
import { pageLocale, type LangParams } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { locale, t } = await pageLocale(params);
  return pageMetadata({ title: t.whatIsPage.title, description: t.whatIsPage.description, path: "/what-is-lorem-ipsum", locale });
}

/** The Latin passages stay in Latin in every language. */
const QUOTES = {
  standard:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  cicero:
    "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit…",
};

export default async function WhatIsLoremIpsum({ params }: LangParams) {
  const { locale, t } = await pageLocale(params);
  const p = t.whatIsPage;
  return (
    <>
      <PageHeader locale={locale} title={p.title} intro={p.intro} crumbs={[{ href: "/what-is-lorem-ipsum", label: p.title }]} />
      <article className="content-prose mx-auto max-w-3xl px-4 pt-8 sm:px-6">
        <Blocks blocks={p.body} locale={locale} quotes={QUOTES} />
      </article>
    </>
  );
}
