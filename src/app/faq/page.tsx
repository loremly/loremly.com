import type { Metadata } from "next";
import Link from "next/link";
import { Faq, JsonLd, faqJsonLd } from "@/components/Faq";
import { PageHeader } from "@/components/PageHeader";
import { FAQ_GROUPS } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "FAQ",
  description:
    "Answers to common questions about Lorem Ipsum and Loremly: the text generator, placeholder images, the free API, licensing and privacy.",
  path: "/faq",
});

export default function FaqPage() {
  const all = FAQ_GROUPS.flatMap((g) => g.items);
  return (
    <>
      <JsonLd data={faqJsonLd(all)} />
      <PageHeader
        title="Frequently Asked Questions"
        intro="Everything about Lorem Ipsum, the generator, placeholder images and the API."
        crumbs={[{ href: "/faq", label: "FAQ" }]}
      />

      {/* jump links */}
      <nav aria-label="FAQ topics" className="mx-auto mt-6 flex max-w-6xl flex-wrap gap-2 px-4 sm:px-6">
        {FAQ_GROUPS.map((g) => (
          <a
            key={g.id}
            href={`#${g.id}`}
            className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm text-muted transition hover:border-accent hover:text-accent"
          >
            {g.title} <span className="text-faint">{g.items.length}</span>
          </a>
        ))}
      </nav>

      <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
       <div className="max-w-3xl space-y-14">
        {FAQ_GROUPS.map((g) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-24">
            <h2 id={`${g.id}-title`} className="mb-5 text-2xl font-bold tracking-tight">
              {g.title}
            </h2>
            <Faq items={g.items} title={null} id={null} />
          </section>
        ))}

        <section className="rounded-2xl border border-border bg-surface-2 p-6">
          <h2 className="text-lg font-semibold">Still have a question?</h2>
          <p className="mt-1 text-muted">
            Email us at{" "}
            <a href={`mailto:${site.contactEmail}`} className="text-accent underline underline-offset-2">
              {site.contactEmail}
            </a>
            , or see the <Link href="/docs" className="text-accent underline underline-offset-2">API docs</Link> for developer details.
          </p>
        </section>
       </div>
      </div>
    </>
  );
}
