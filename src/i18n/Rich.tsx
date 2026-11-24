import Link from "next/link";
import { Fragment } from "react";
import type { Block } from "./dictionaries/en";
import type { Locale } from "./locales";
import { localizePath } from "./paths";

const TOKEN = /\*\*(.+?)\*\*|\*(.+?)\*|\[(.+?)\]\((.+?)\)|\{(\w+)\}/g;

/**
 * Renders a translated string with light markup: **bold**, *italic*, [text](/path) and {placeholders}.
 * Internal links point to the same page in the current language.
 */
export function Rich({
  text,
  locale,
  vars = {},
  strongClass,
  linkClass,
}: {
  text: string;
  locale: Locale;
  /** Values for {placeholders}; can be text or elements (e.g. an email link). */
  vars?: Record<string, React.ReactNode>;
  strongClass?: string;
  linkClass?: string;
}) {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const key = out.length;
    if (m[1] !== undefined) out.push(<strong key={key} className={strongClass}>{m[1]}</strong>);
    else if (m[2] !== undefined) out.push(<em key={key}>{m[2]}</em>);
    else if (m[3] !== undefined) {
      const href = m[4];
      out.push(
        href.startsWith("/") ? (
          <Link key={key} href={localizePath(locale, href)} className={linkClass}>{m[3]}</Link>
        ) : (
          <a key={key} href={href} className={linkClass}>{m[3]}</a>
        ),
      );
    } else out.push(<Fragment key={key}>{m[5] in vars ? vars[m[5]] : m[0]}</Fragment>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

/** Renders an article made of translated blocks (paragraphs, headings, lists, quotes). */
export function Blocks({
  blocks,
  locale,
  quotes = {},
  vars,
}: {
  blocks: Block[];
  locale: Locale;
  /** The text for "quote" blocks, by name. */
  quotes?: Record<string, string>;
  vars?: Record<string, React.ReactNode>;
}) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.type === "h2") return <h2 key={i}><Rich text={b.text} locale={locale} vars={vars} /></h2>;
        if (b.type === "quote") return <blockquote key={i} lang="la">{quotes[b.text]}</blockquote>;
        if (b.type === "ul")
          return (
            <ul key={i}>
              {b.items.map((item, j) => (
                <li key={j}><Rich text={item} locale={locale} vars={vars} /></li>
              ))}
            </ul>
          );
        return <p key={i}><Rich text={b.text} locale={locale} vars={vars} /></p>;
      })}
    </>
  );
}
