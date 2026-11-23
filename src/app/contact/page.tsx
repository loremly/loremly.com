import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Get in touch with Loremly: questions, bug reports, API help, partnerships and press.",
  path: "/contact",
});

const TOPICS = [
  { title: "Support", body: "Questions about the generator, or something not working.", subject: "Support" },
  { title: "API & Developers", body: "Help with the API, higher usage, or integrations.", subject: "API & developers" },
  { title: "Partnerships & Press", body: "Working together, writing about Loremly, or media requests.", subject: "Partnerships & press" },
];

const mailto = (subject?: string) =>
  `mailto:${site.contactEmail}${subject ? `?subject=${encodeURIComponent(`[Loremly] ${subject}`)}` : ""}`;

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact"
        intro="Questions, ideas or found a bug? We'd love to hear from you."
        crumbs={[{ href: "/contact", label: "Contact" }]}
      />

      <div className="mx-auto max-w-6xl space-y-10 px-4 pt-8 sm:px-6">
        <section aria-label="Email" className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <p className="text-sm font-medium text-muted">Email us at</p>
          <a href={mailto()} className="mt-1 inline-block text-2xl font-bold tracking-tight text-accent hover:underline sm:text-3xl">
            {site.contactEmail}
          </a>
        </section>

        <section aria-labelledby="topics-title">
          <h2 id="topics-title" className="text-xl font-bold tracking-tight">What&apos;s it about?</h2>
          <p className="mt-1 text-muted">Pick a topic to start an email with the subject already filled in.</p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-3">
            {TOPICS.map((t) => (
              <li key={t.title}>
                <a href={mailto(t.subject)} className="flex h-full flex-col rounded-2xl border border-border bg-surface p-5 transition hover:border-accent">
                  <h3 className="font-semibold">{t.title}</h3>
                  <p className="mt-1 flex-1 text-[15px] text-muted">{t.body}</p>
                  <span className="mt-4 text-sm font-medium text-accent">Write to us →</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface-2 p-6">
            <h2 className="font-semibold">Looking for a quick answer?</h2>
            <p className="mt-1 text-[15px] text-muted">Most questions about the generator, images, licensing and the API are answered in the FAQ.</p>
            <Link href="/faq" className="mt-3 inline-block text-[15px] font-medium text-accent hover:underline">
              Read the FAQ →
            </Link>
          </div>
          <div className="rounded-2xl border border-border bg-surface-2 p-6">
            <h2 className="font-semibold">Reporting a bug?</h2>
            <p className="mt-1 text-[15px] text-muted">
              Tell us the page, what you expected and what happened. If it&apos;s about generated text or an image, include the share link or URL.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
