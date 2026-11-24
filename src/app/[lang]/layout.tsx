import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RootShell, rootMetadata, rootViewport } from "@/components/RootShell";
import { LOCALES, isLocale } from "@/i18n/locales";

/**
 * Root layout for the translated pages. English is served at "/" (next.config.ts rewrites
 * "/faq" to "/en/faq" internally); other languages live at "/es/faq", "/fr/faq" and so on.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? rootMetadata(lang) : {};
}

export const viewport = rootViewport;

export default async function LocaleLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <RootShell locale={lang}>{children}</RootShell>;
}
