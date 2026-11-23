import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Generator } from "@/components/generator/Generator";
import { ArrowRightIcon } from "@/components/icons";
import { PageHeader } from "@/components/PageHeader";
import { PRESETS, getPreset } from "@/lib/presets";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRESETS.map((p) => ({ slug: p.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const preset = getPreset((await params).slug);
  if (!preset) return {};
  return pageMetadata({ title: preset.title, description: preset.description, path: `/${preset.slug}` });
}

export default async function PresetPage({ params }: Params) {
  const preset = getPreset((await params).slug);
  if (!preset) notFound();

  const related = PRESETS.filter((p) => p.slug !== preset.slug).slice(0, 8);

  return (
    <>
      <PageHeader
        title={preset.h1}
        intro={preset.intro}
        crumbs={[
          { href: "/generators", label: "Generators" },
          { href: `/${preset.slug}`, label: preset.shortTitle },
        ]}
      />

      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <Generator initial={preset.options} showPresets={false} />
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-16 sm:px-6 lg:grid-cols-[1.3fr_1fr]">
        <section aria-labelledby="uses-title">
          <h2 id="uses-title" className="text-xl font-semibold">Good for</h2>
          <ul className="mt-4 space-y-2">
            {preset.uses.map((u) => (
              <li key={u} className="flex items-start gap-3 text-muted">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                {u}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            {preset.description} Everything is generated in your browser. Use <strong className="text-text">Share</strong> to send a link that
            reproduces this exact text, or call the{" "}
            <Link href="/docs" className="text-accent underline underline-offset-2">free API</Link> with the same options.
          </p>
        </section>

        <aside aria-labelledby="related-title">
          <h2 id="related-title" className="text-xl font-semibold">More generators</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {related.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/${p.slug}`}
                  className="group flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3 text-[15px] transition hover:border-accent hover:text-accent"
                >
                  {p.shortTitle}
                  <ArrowRightIcon width={15} height={15} className="text-muted" />
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  );
}
