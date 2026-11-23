import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { GeneratorCard } from "@/components/GeneratorCard";
import { PageHeader } from "@/components/PageHeader";
import { PRESETS } from "@/lib/presets";

export const metadata: Metadata = pageMetadata({
  title: "All Generators",
  description:
    "Every Loremly generator in one place: paragraphs, words, sentences, characters, lists, HTML, Markdown, JSX, JSON, and themed ipsum styles.",
  path: "/generators",
});

export default function GeneratorsPage() {
  return (
    <>
      <PageHeader
        title="All Generators"
        intro="Ready-made Lorem Ipsum generators for common jobs. Open one, and you can still change every setting."
        crumbs={[{ href: "/generators", label: "Generators" }]}
      />
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PRESETS.map((p) => (
            <li key={p.slug}>
              <GeneratorCard preset={p} as="h2" />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
