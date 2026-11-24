"use client";

import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { LANGUAGES, LOCALES } from "@/i18n/locales";
import { isTranslatedPath, localizePath, splitLocale } from "@/i18n/paths";
import { CheckIcon } from "./icons";

/**
 * Globe button in the header that opens a list of languages.
 * Each link goes to the same page in that language, or to that language's homepage
 * when the current page is English only (blog, docs, legal).
 */
export function LanguageSwitcher() {
  const { locale, t } = useI18n();
  const pathname = usePathname();
  const { path } = splitLocale(pathname);
  const translated = isTranslatedPath(path);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const menuId = useId();

  // Close on outside click or Escape.
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        root.current?.querySelector("button")?.focus();
      }
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`${t.header.language}: ${LANGUAGES[locale].name}`}
        title={t.header.language}
        onClick={() => setOpen((v) => !v)}
        className="flex h-9 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-muted transition hover:bg-surface-2 hover:text-text"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
        </svg>
        <span className="uppercase">{locale}</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden className={`transition-transform ${open ? "rotate-180" : ""}`}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div
          id={menuId}
          className="absolute right-0 top-full z-50 mt-2 w-60 overflow-hidden rounded-xl border border-border bg-surface py-1.5 shadow-lg"
        >
          {!translated && <p className="border-b border-border px-4 pt-1.5 pb-2.5 text-xs text-muted">{t.header.englishOnly}</p>}
          <ul aria-label={t.header.language}>
            {LOCALES.map((l) => {
              const current = l === locale;
              // A full page load, so <html lang> and every string switch together.
              const href = translated ? localizePath(l, path) : l === "en" ? path : localizePath(l, "/");
              return (
                <li key={l}>
                  <a
                    href={href}
                    hrefLang={LANGUAGES[l].hreflang}
                    lang={LANGUAGES[l].hreflang}
                    aria-current={current ? "true" : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between gap-3 px-4 py-2 text-[15px] transition hover:bg-surface-2 ${
                      current ? "font-medium text-accent" : "text-text"
                    }`}
                  >
                    {LANGUAGES[l].name}
                    {current && <CheckIcon width={16} height={16} />}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
