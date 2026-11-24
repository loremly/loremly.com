import { lang } from "next/root-params";
import { NotFoundView } from "@/components/NotFoundView";
import { DEFAULT_LOCALE, isLocale } from "@/i18n/locales";

export default async function NotFound() {
  const value = await lang();
  return <NotFoundView locale={value && isLocale(value) ? value : DEFAULT_LOCALE} />;
}
