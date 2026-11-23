import Link from "next/link";
import { PRESETS } from "@/lib/presets";
import { Logo } from "./icons";
import { SocialIcons } from "./SocialIcons";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-border bg-surface-2">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            Free placeholder text for designers, developers and writers.
          </p>
        </div>

        <FooterCol title="Generators">
          {PRESETS.slice(0, 5).map((p) => (
            <FooterLink key={p.slug} href={`/${p.slug}`}>{p.shortTitle}</FooterLink>
          ))}
          <FooterLink href="/generators">See All</FooterLink>
        </FooterCol>

        <FooterCol title="Resources">
          <FooterLink href="/placeholder-images">Placeholder Images</FooterLink>
          <FooterLink href="/docs">Free API</FooterLink>
          <FooterLink href="/what-is-lorem-ipsum">What Is Lorem Ipsum?</FooterLink>
          <FooterLink href="/blog">Blog</FooterLink>
          <FooterLink href="/faq">FAQ</FooterLink>
        </FooterCol>

        <FooterCol title="Company">
          <FooterLink href="/about">About</FooterLink>
          <FooterLink href="/privacy">Privacy Policy</FooterLink>
          <FooterLink href="/terms">Terms of Use</FooterLink>
          <FooterLink href="/contact">Contact</FooterLink>
        </FooterCol>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col-reverse items-center justify-between gap-3 px-4 py-4 sm:flex-row sm:px-6">
          <p className="text-sm text-muted">© {year} Loremly.com. All rights reserved.</p>
          <SocialIcons />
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
