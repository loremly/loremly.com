export interface FaqItem {
  q: string;
  a: string;
}

export function Faq({
  items,
  title = "Frequently asked questions",
  id = "faq",
}: {
  items: FaqItem[];
  title?: string | null;
  /** Anchor id; pass null when the FAQ sits inside a section that already has one. */
  id?: string | null;
}) {
  return (
    <section id={id ?? undefined} className="scroll-mt-24">
      {title && <h2 className="mb-6 text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>}
      <div className="divide-y divide-border rounded-2xl border border-border bg-surface">
        {items.map((item) => (
          <details key={item.q} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-base font-medium hover:bg-surface-2">
              {item.q}
              <svg
                className="shrink-0 text-muted transition-transform group-open:rotate-180"
                width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <p className="px-5 pb-5 text-[15px] leading-relaxed text-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON-LD must be inlined; content is our own static data.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
