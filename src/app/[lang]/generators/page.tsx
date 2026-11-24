import type { Metadata } from "next";
import { GeneratorCard } from "@/components/GeneratorCard";
import { PageHeader } from "@/components/PageHeader";
import { pageLocale, type LangParams } from "@/i18n/server";
import { PRESETS } from "@/lib/presets";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { locale, t } = await pageLocale(params);
  return pageMetadata({ title: t.generatorsPage.title, description: t.generatorsPage.description, path: "/generators", locale });
}

export default async function GeneratorsPage({ params }: LangParams) {
  const { locale, t } = await pageLocale(params);
  return (
    <>
      <PageHeader
        locale={locale}
        title={t.generatorsPage.title}
        intro={t.generatorsPage.intro}
        crumbs={[{ href: "/generators", label: t.generatorsPage.crumb }]}
      />
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PRESETS.map((p) => (
            <li key={p.slug}>
              <GeneratorCard preset={p} dict={t} locale={locale} as="h2" />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
