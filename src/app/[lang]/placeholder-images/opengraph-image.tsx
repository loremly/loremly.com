import { getDictionary } from "@/i18n/dictionaries";
import { LANGUAGES, LOCALES, isLocale } from "@/i18n/locales";
import { OG_SIZE, renderOg } from "@/lib/og";

export const alt = "Loremly placeholder image generator";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export default async function OgImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  // The share-image font only has Latin letters; other scripts use the English image.
  const t = getDictionary(isLocale(lang) && LANGUAGES[lang].latin ? lang : "en").og.images;
  return renderOg({ eyebrow: t.eyebrow, title: t.title, subtitle: t.subtitle, pills: t.pills, visual: "image" });
}
