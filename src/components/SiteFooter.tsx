import Link from "next/link";
import { getDictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locales";
import { localizePath } from "@/i18n/paths";
import { PRESETS } from "@/lib/presets";
import { Logo } from "./icons";
import { SocialIcons } from "./SocialIcons";

export function SiteFooter({ locale }: { locale: Locale }) {
  const year = new Date().getFullYear();
  const t = getDictionary(locale);
  const f = t.footer;
  const href = (path: string) => localizePath(locale, path);
  return (
    <footer className="mt-24 border-t border-border bg-surface-2">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{f.tagline}</p>
        </div>

        <FooterCol title={f.generators}>
          {PRESETS.slice(0, 5).map((p) => (
            <FooterLink key={p.slug} href={href(`/${p.slug}`)}>{t.presets[p.slug as keyof typeof t.presets].shortTitle}</FooterLink>
          ))}
          <FooterLink href={href("/generators")}>{f.seeAll}</FooterLink>
        </FooterCol>

        <FooterCol title={f.resources}>
          <FooterLink href={href("/placeholder-images")}>{f.placeholderImages}</FooterLink>
          <FooterLink href="/docs">{f.freeApi}</FooterLink>
          <FooterLink href={href("/what-is-lorem-ipsum")}>{f.whatIs}</FooterLink>
          <FooterLink href={href("/blog")}>{f.blog}</FooterLink>
          <FooterLink href={href("/faq")}>{f.faq}</FooterLink>
        </FooterCol>

        <FooterCol title={f.company}>
          <FooterLink href={href("/about")}>{f.about}</FooterLink>
          <FooterLink href="/privacy">{f.privacy}</FooterLink>
          <FooterLink href="/terms">{f.terms}</FooterLink>
          <FooterLink href={href("/contact")}>{f.contact}</FooterLink>
        </FooterCol>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col-reverse items-center justify-between gap-3 px-4 py-4 sm:flex-row sm:px-6">
          <p className="text-sm text-muted">© {year} Loremly.com. {f.rights}</p>
          <SocialIcons label={f.socialMedia} itemLabel={f.socialLabel} />
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-text">{title}</h2>
      <ul className="mt-3 space-y-2">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-[15px] text-muted transition hover:text-accent">
        {children}
      </Link>
    </li>
  );
}
