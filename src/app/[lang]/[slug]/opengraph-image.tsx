import type { PresetSlug } from "@/components/GeneratorCard";
import { getDictionary } from "@/i18n/dictionaries";
import { LANGUAGES, isLocale } from "@/i18n/locales";
import { OG_SIZE, renderOg } from "@/lib/og";
import { PRESETS, getPreset } from "@/lib/presets";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Loremly generator";

export function generateStaticParams() {
  return PRESETS.map((p) => ({ slug: p.slug }));
}

export default async function OgImage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  // The share-image font only has Latin letters; other scripts use the English image.
  const t = getDictionary(isLocale(lang) && LANGUAGES[lang].latin ? lang : "en");
  const preset = getPreset(slug);
  const text = preset ? t.presets[preset.slug as PresetSlug] : undefined;
  return renderOg({
    eyebrow: t.og.generator.eyebrow,
    title: text?.h1 ?? t.home.h1,
    subtitle: text?.tagline,
    pills: t.og.generator.pills,
  });
}
