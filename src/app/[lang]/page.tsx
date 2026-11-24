import type { Metadata } from "next";
import Link from "next/link";
import { Faq, JsonLd, faqJsonLd } from "@/components/Faq";
import { GeneratorCard } from "@/components/GeneratorCard";
import { Generator } from "@/components/generator/Generator";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";
import { fmt } from "@/i18n/format";
import { LANGUAGES } from "@/i18n/locales";
import { localizePath } from "@/i18n/paths";
import { Rich } from "@/i18n/Rich";
import { pageLocale, type LangParams } from "@/i18n/server";
import { HOME_FAQ, faqItems } from "@/lib/content";
import { PRESETS } from "@/lib/presets";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

const STANDARD_PASSAGE =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { locale, t } = await pageLocale(params);
  return pageMetadata({ title: t.meta.title, description: t.meta.description, path: "/", locale, absoluteTitle: true, ownImage: true });
}

export default async function Home({ params }: LangParams) {
  const { locale, t } = await pageLocale(params);
  const h = t.home;
  const strong = "font-semibold text-text";
  const faq = faqItems(t, HOME_FAQ);

  return (
    <>
      {/* Tells Google the site name to show in search results ("Loremly"). */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: site.name,
          alternateName: "Loremly.com",
          url: `${site.url}/`,
          inLanguage: LANGUAGES[locale].hreflang,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: site.name,
          url: `${site.url}${localizePath(locale, "/")}`,
          description: t.meta.description,
          inLanguage: LANGUAGES[locale].hreflang,
          applicationCategory: "DesignApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }}
      />
      <JsonLd data={faqJsonLd(faq)} />

      {/* Hero + tool */}
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{h.h1}</h1>
          <p className="mx-auto mt-3 max-w-2xl text-lg leading-relaxed text-pretty text-muted">{h.intro}</p>
        </div>
        <div className="mt-8">
          <Generator persist />
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-20 px-4 pt-16 sm:px-6 sm:space-y-24">
        {/* Benefits */}
        <section aria-label={h.whyLabel}>
          <ul className="grid gap-6 sm:grid-cols-3">
            {h.benefits.map((b) => (
              <li key={b.title} className="flex gap-3">
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                  <CheckIcon width={16} height={16} />
                </span>
                <div>
                  <h2 className="text-base font-semibold">{b.title}</h2>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted">{b.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Placeholder images promo */}
        <Link
          href={localizePath(locale, "/placeholder-images")}
          className="group flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-accent-soft/50 p-6 transition hover:border-accent sm:flex-row sm:items-center sm:p-8"
        >
          <div>
            <p className="text-sm font-semibold text-accent">{h.promo.badge}</p>
            <h2 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">{h.promo.title}</h2>
            <p className="mt-1 text-muted">{h.promo.body}</p>
          </div>
          <span className="btn-primary inline-flex h-11 shrink-0 items-center gap-2 rounded-xl px-5 text-[15px] font-medium">
            {h.promo.cta} <ArrowRightIcon width={16} height={16} />
          </span>
        </Link>

        {/* About Loremly + About Lorem Ipsum */}
        <section className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{h.about.title}</h2>
            <div className="mt-4 space-y-4 text-[17px] leading-[1.8] text-muted">
              {h.about.paragraphs.map((p) => (
                <p key={p}>
                  <Rich text={p} locale={locale} strongClass={strong} />
                </p>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{h.what.title}</h2>
            <div className="mt-4 space-y-4 text-[17px] leading-[1.8] text-muted">
              <p>
                <Rich text={h.what.p1} locale={locale} strongClass={strong} />
              </p>
              <blockquote lang="la" className="rounded-xl border-l-4 border-accent bg-surface-2 px-5 py-4 text-[15px] leading-relaxed text-text italic">
                “{STANDARD_PASSAGE}”
              </blockquote>
              <p>
                <Rich text={h.what.p2} locale={locale} strongClass={strong} />
              </p>
              <Link href={localizePath(locale, "/what-is-lorem-ipsum")} className="inline-flex items-center gap-1 font-medium text-accent hover:underline">
                {h.what.link} <ArrowRightIcon width={15} height={15} />
              </Link>
            </div>
          </div>
        </section>

        {/* How to use + common uses */}
        <section className="grid gap-12 rounded-3xl bg-surface-2 p-6 sm:p-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{h.howTo.title}</h2>
            <ol className="mt-6 space-y-5">
              {h.howTo.steps.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-sm font-semibold text-accent-fg">{i + 1}</span>
                  <div>
                    <h3 className="font-semibold">{step.title}</h3>
                    <p className="mt-0.5 text-[15px] leading-relaxed text-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{h.uses.title}</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {h.uses.items.map((u) => (
                <li key={u} className="flex items-start gap-2.5 text-[15px] leading-snug">
                  <CheckIcon width={18} height={18} className="mt-px shrink-0 text-accent" />
                  {u}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Generators */}
        <section aria-labelledby="generators-title">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="generators-title" className="text-2xl font-bold tracking-tight sm:text-3xl">{h.more.title}</h2>
              <p className="mt-2 text-muted">{h.more.intro}</p>
            </div>
            <Link href={localizePath(locale, "/generators")} className="inline-flex items-center gap-1 font-medium text-accent hover:underline">
              {fmt(h.more.seeAll, { n: PRESETS.length })} <ArrowRightIcon width={15} height={15} />
            </Link>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PRESETS.slice(0, 9).map((p) => (
              <li key={p.slug}>
                <GeneratorCard preset={p} dict={t} locale={locale} />
              </li>
            ))}
          </ul>
        </section>

        <div className="mx-auto max-w-3xl">
          <Faq items={faq} title={h.faqTitle} />
        </div>
      </div>
    </>
  );
}
