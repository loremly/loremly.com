"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { PRESETS } from "@/lib/presets";
import { nav } from "@/lib/site";
import { CloseIcon, Logo, MenuIcon } from "./icons";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const onPreset = PRESETS.some((p) => pathname === `/${p.slug}`);
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href) || (href === "/generators" && onPreset);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur">
      {/* equal side columns keep the menu exactly centred */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr]">
        <Link href="/" aria-label="Loremly home" onClick={() => setOpen(false)} className="flex items-center justify-self-start">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`rounded-lg px-3 py-2 text-[15px] transition ${
                isActive(item.href) ? "font-medium text-accent" : "text-muted hover:bg-surface-2 hover:text-text"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 justify-self-end">
          <ThemeToggle />
          <button
            type="button"
            className="grid size-10 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-text md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border px-4 py-2 md:hidden">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`block rounded-lg px-3 py-3 text-base ${isActive(item.href) ? "font-medium text-accent" : "text-text"} hover:bg-surface-2`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
