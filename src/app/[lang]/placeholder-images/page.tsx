import type { Metadata } from "next";
import { Faq, JsonLd, faqJsonLd } from "@/components/Faq";
import { ImageGenerator } from "@/components/generator/ImageGenerator";
import { PageHeader } from "@/components/PageHeader";
import { Rich } from "@/i18n/Rich";
import { pageLocale, type LangParams } from "@/i18n/server";
import { IMAGE_FAQ, faqItems } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { locale, t } = await pageLocale(params);
  return pageMetadata({ title: t.imagesPage.title, description: t.imagesPage.description, path: "/placeholder-images", locale, ownImage: true });
}

export default async function PlaceholderImagesPage({ params }: LangParams) {
  const { locale, t } = await pageLocale(params);
  const p = t.imagesPage;
  const faq = faqItems(t, IMAGE_FAQ);
  const api = `${site.url}/api/v1`;
  const c = p.codeComments;

  return (
    <>
      <JsonLd data={faqJsonLd(faq)} />
      <PageHeader locale={locale} title={p.title} intro={p.intro} crumbs={[{ href: "/placeholder-images", label: p.crumb }]} />

      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        <ImageGenerator />
      </div>

      <div className="mx-auto max-w-6xl space-y-20 px-4 pt-16 sm:px-6">
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{p.urlTitle}</h2>
            <p className="mt-3 text-muted">{p.urlBody}</p>
            <div className="content-prose mt-6">
              <pre><code>{`<!-- ${c.nature} -->
<img src="${api}/photo?w=600&h=400&seed=hero&category=nature">

<!-- ${c.grayscale} -->
<img src="${api}/photo?w=600&h=400&grayscale=1">

<!-- ${c.illustration} -->
<img src="${api}/photo?w=600&h=400&type=illustration&style=waves">

<!-- ${c.grey} -->
<img src="${api}/image?w=600&h=400">`}</code></pre>
            </div>
            <p className="mt-4 text-[15px] text-muted">
              <Rich text={p.docsLink} locale={locale} linkClass="text-accent underline underline-offset-2" />
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{p.whichTitle}</h2>
            <div className="mt-6 space-y-4">
              {p.types.map((type) => (
                <div key={type.title} className="rounded-2xl border border-border bg-surface p-5">
                  <h3 className="font-semibold">{type.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted">{type.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-3xl">
          <Faq items={faq} title={p.faqTitle} />
        </div>
      </div>
    </>
  );
}
