"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { localizePath, splitLocale } from "@/i18n/paths";
import { PRESETS } from "@/lib/presets";
import { nav } from "@/lib/site";
import { CloseIcon, Logo, MenuIcon } from "./icons";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  const { locale, t } = useI18n();
  const { path } = splitLocale(usePathname());
  const [open, setOpen] = useState(false);
  const onPreset = PRESETS.some((p) => path === `/${p.slug}`);
  const isActive = (href: string) =>
    href === "/" ? path === "/" : path.startsWith(href) || (href === "/generators" && onPreset);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur">
      {/* equal side columns keep the menu exactly centred */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr]">
        <Link
          href={localizePath(locale, "/")}
          aria-label={t.header.home}
          onClick={() => setOpen(false)}
          className="flex items-center justify-self-start"
        >
          <Logo />
        </Link>

        <nav aria-label={t.header.mainMenu} className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={localizePath(locale, item.href)}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`whitespace-nowrap rounded-lg px-3 py-2 text-[15px] transition ${
                isActive(item.href) ? "font-medium text-accent" : "text-muted hover:bg-surface-2 hover:text-text"
              }`}
            >
              {t.nav[item.key]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 justify-self-end">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            type="button"
            className="grid size-10 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-text md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.header.closeMenu : t.header.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label={t.header.mainMenu} className="border-t border-border px-4 py-2 md:hidden">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={localizePath(locale, item.href)}
              onClick={() => setOpen(false)}
              className={`block rounded-lg px-3 py-3 text-base ${isActive(item.href) ? "font-medium text-accent" : "text-text"} hover:bg-surface-2`}
            >
              {t.nav[item.key]}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
