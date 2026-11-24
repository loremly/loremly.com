import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locales";
import { localizePath } from "@/i18n/paths";
import type { Preset } from "@/lib/presets";
import { ArrowRightIcon } from "./icons";

export type PresetSlug = keyof Dictionary["presets"];

export function GeneratorCard({
  preset,
  dict,
  locale,
  as: Heading = "h3",
}: {
  preset: Preset;
  dict: Dictionary;
  locale: Locale;
  as?: "h2" | "h3";
}) {
  const text = dict.presets[preset.slug as PresetSlug];
  return (
    <Link
      href={localizePath(locale, `/${preset.slug}`)}
      className="group flex h-full items-start gap-4 rounded-2xl border border-border bg-surface p-5 transition hover:border-accent hover:bg-accent-soft/40 hover:shadow-sm"
    >
      <span
        aria-hidden
        className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft font-mono text-[13px] font-semibold text-accent transition group-hover:bg-accent group-hover:text-accent-fg"
      >
        {preset.icon}
      </span>
      <span className="min-w-0 flex-1">
        <Heading className="flex items-center justify-between gap-2 text-base font-semibold text-text">
          {text.shortTitle}
          <ArrowRightIcon width={16} height={16} className="shrink-0 text-faint transition group-hover:translate-x-0.5 group-hover:text-accent" />
        </Heading>
        <span className="mt-1 block text-sm leading-relaxed text-muted">{text.tagline}</span>
      </span>
    </Link>
  );
}
