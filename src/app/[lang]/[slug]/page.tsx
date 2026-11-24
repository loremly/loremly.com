import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { type PresetSlug } from "@/components/GeneratorCard";
import { Generator } from "@/components/generator/Generator";
import { ArrowRightIcon } from "@/components/icons";
import { PageHeader } from "@/components/PageHeader";
import { localizePath } from "@/i18n/paths";
import { Rich } from "@/i18n/Rich";
import { pageLocale } from "@/i18n/server";
import { PRESETS, getPreset } from "@/lib/presets";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRESETS.map((p) => ({ slug: p.slug }));
}

type Params = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const { locale, t } = await pageLocale(params);
  const preset = getPreset(slug);
  if (!preset) return {};
  const text = t.presets[preset.slug as PresetSlug];
  return pageMetadata({ title: text.title, description: text.description, path: `/${preset.slug}`, locale, ownImage: true });
}

export default async function PresetPage({ params }: Params) {
  const { slug } = await params;
  const { locale, t } = await pageLocale(params);
  const preset = getPreset(slug);
  if (!preset) notFound();
  const text = t.presets[preset.slug as PresetSlug];
  const related = PRESETS.filter((p) => p.slug !== preset.slug).slice(0, 8);

  return (
    <>
      <PageHeader
        locale={locale}
        title={text.h1}
        intro={text.intro}
        crumbs={[
          { href: "/generators", label: t.generatorsPage.crumb },
          { href: `/${preset.slug}`, label: text.shortTitle },
        ]}
      />

      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <Generator initial={preset.options} showPresets={false} />
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-16 sm:px-6 lg:grid-cols-[1.3fr_1fr]">
        <section aria-labelledby="uses-title">
          <h2 id="uses-title" className="text-xl font-semibold">{t.generatorPage.goodFor}</h2>
          <ul className="mt-4 space-y-2">
            {text.uses.map((u) => (
              <li key={u} className="flex items-start gap-3 text-muted">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                {u}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            <Rich
              text={t.generatorPage.footnote}
              locale={locale}
              vars={{ description: text.description }}
              strongClass="text-text"
              linkClass="text-accent underline underline-offset-2"
            />
          </p>
        </section>

        <aside aria-labelledby="related-title">
          <h2 id="related-title" className="text-xl font-semibold">{t.generatorPage.moreGenerators}</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {related.map((p) => (
              <li key={p.slug}>
                <Link
                  href={localizePath(locale, `/${p.slug}`)}
                  className="group flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3 text-[15px] transition hover:border-accent hover:text-accent"
                >
                  {t.presets[p.slug as PresetSlug].shortTitle}
                  <ArrowRightIcon width={15} height={15} className="text-muted" />
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  );
}
