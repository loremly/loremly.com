import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CodeTabs } from "@/components/api/CodeTabs";
import { CheckIcon } from "@/components/icons";
import { PageHeader } from "@/components/PageHeader";
import { ENDPOINTS, snippets, type EndpointDef } from "@/lib/api-docs";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "API Docs",
  description:
    "A free, CORS-enabled REST API for placeholder text and images. No API key. Get Lorem Ipsum as text, HTML, Markdown, JSON or JSX, real placeholder photos, or solid-color SVG/PNG images.",
  path: "/docs",
  ownImage: true,
});

const NAV = [
  { id: "quick-start", label: "Quick start" },
  ...ENDPOINTS.map((e) => ({ id: e.id, label: e.title })),
  { id: "errors", label: "Errors & limits" },
  { id: "fair-use", label: "Fair use" },
];

const FACTS = ["Free forever", "No API key", "CORS enabled", "Cached at the edge"];

const Code = ({ children }: { children: React.ReactNode }) => (
  <code className="rounded-md border border-border bg-surface-2 px-1.5 py-0.5 font-mono text-[0.85em]">{children}</code>
);

function Section({ id, title, children }: { id: string; title: React.ReactNode; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      <div className="mt-5 space-y-5">{children}</div>
    </section>
  );
}

function Endpoint({ ep }: { ep: EndpointDef }) {
  const first = ep.examples.find((e) => e.query) ?? ep.examples[0];
  const url = `${site.url}${ep.path}${first.query ? `?${first.query}` : ""}`;
  return (
    <Section
      id={ep.id}
      title={
        <span className="flex flex-wrap items-center gap-3">
          {ep.title}
          <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-2 px-2.5 py-1 text-base font-normal">
            <span className="rounded-md bg-success/15 px-1.5 py-0.5 font-mono text-xs font-bold text-success">GET</span>
            <span className="font-mono text-sm">{ep.path}</span>
          </span>
        </span>
      }
    >
      <p className="text-[17px] text-muted">{ep.summary}</p>

      <CodeTabs tabs={snippets(url, ep.id)} title="Example" />

      <div>
        <h3 className="mb-3 font-semibold">Parameters</h3>
        <p className="mb-3 text-sm text-muted">All parameters are optional.</p>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[620px] text-sm">
            <thead className="bg-surface-2 text-left">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Name</th>
                <th className="px-4 py-2.5 font-semibold">Values</th>
                <th className="px-4 py-2.5 font-semibold">Default</th>
                <th className="px-4 py-2.5 font-semibold">Description</th>
              </tr>
            </thead>
            <tbody>
              {ep.params.map((p) => (
                <tr key={p.name} className="border-t border-border align-top">
                  <td className="px-4 py-3">
                    <Code>{p.name}</Code>
                  </td>
                  <td className="max-w-[220px] px-4 py-3 text-xs leading-relaxed text-muted">
                    {p.type === "select"
                      ? p.values!.filter(Boolean).join(" · ")
                      : p.type === "number"
                        ? `${p.min ?? ""}–${p.max?.toLocaleString("en-US") ?? ""}`
                        : p.type === "boolean"
                          ? "1"
                          : p.type === "color"
                            ? "hex, e.g. 4f46e5"
                            : p.hint ?? "text"}
                  </td>
                  <td className="px-4 py-3 text-xs whitespace-nowrap text-muted">{p.default ? <Code>{p.default}</Code> : "—"}</td>
                  <td className="px-4 py-3 text-muted">{p.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ul className="space-y-2">
        {ep.notes.map((n) => (
          <li key={n} className="flex gap-2.5 text-[15px] text-muted">
            <CheckIcon width={18} height={18} className="mt-0.5 shrink-0 text-accent" />
            {n}
          </li>
        ))}
      </ul>
    </Section>
  );
}

export default function DevelopersPage() {
  const base = `${site.url}/api/v1`;

  return (
    <>
      <PageHeader
        title="API Docs"
        intro="Free placeholder text and images for your code and tests. One GET request, no sign-up."
        crumbs={[{ href: "/docs", label: "API" }]}
      />

      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        <ul className="flex flex-wrap gap-2">
          {FACTS.map((f) => (
            <li key={f} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-sm">
              <CheckIcon width={15} height={15} className="text-success" /> {f}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl border border-border bg-surface-2 px-4 py-3">
          <span className="text-sm font-medium">Base URL</span>
          <code className="font-mono text-sm">{base}</code>
        </div>
      </div>

      {/* mobile section links */}
      <nav aria-label="On this page" className="mx-auto mt-6 flex max-w-6xl gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:px-6 lg:hidden">
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} className="shrink-0 rounded-full border border-border px-3 py-1 text-sm text-muted hover:text-accent">
            {n.label}
          </a>
        ))}
      </nav>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 pt-10 sm:px-6 lg:grid-cols-[180px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-24">
            <p className="mb-3 text-xs font-semibold tracking-wider text-faint uppercase">On this page</p>
            <ul className="space-y-1 border-l border-border">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="-ml-px block border-l border-transparent py-1 pl-4 text-sm text-muted transition hover:border-accent hover:text-text">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="min-w-0 space-y-16">
          <Section id="quick-start" title="Quick start">
            <p className="text-[17px] text-muted">There are three endpoints. Every option has a sensible default, so the shortest request just works.</p>
            <div className="overflow-hidden rounded-xl border border-border">
              {ENDPOINTS.map((e) => (
                <a key={e.id} href={`#${e.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border px-4 py-3 first:border-t-0 hover:bg-surface-2">
                  <span className="rounded-md bg-success/15 px-1.5 py-0.5 font-mono text-xs font-bold text-success">GET</span>
                  <span className="w-36 font-mono text-sm">{e.path}</span>
                  <span className="text-sm text-muted">{e.summary}</span>
                </a>
              ))}
            </div>
            <CodeTabs title="Example" tabs={snippets(`${base}/lorem?count=2`, "lorem")} />
            <p className="text-sm text-muted">
              For images, just use the URL in an <Code>{"<img>"}</Code> tag:{" "}
              <Code>{`<img src="${base}/photo?w=600&h=400" alt="">`}</Code>
            </p>
          </Section>

          {ENDPOINTS.map((e) => (
            <Endpoint key={e.id} ep={e} />
          ))}

          <Section id="errors" title="Errors & limits">
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full min-w-[520px] text-sm">
                <thead className="bg-surface-2 text-left">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Status</th>
                    <th className="px-4 py-2.5 font-semibold">Meaning</th>
                  </tr>
                </thead>
                <tbody className="text-muted">
                  <tr className="border-t border-border"><td className="px-4 py-3"><Code>200</Code></td><td className="px-4 py-3">Success.</td></tr>
                  <tr className="border-t border-border"><td className="px-4 py-3"><Code>404</Code></td><td className="px-4 py-3">Unknown endpoint. Check the path.</td></tr>
                  <tr className="border-t border-border"><td className="px-4 py-3"><Code>429</Code></td><td className="px-4 py-3">Too many requests. Slow down, or cache responses, and try again shortly.</td></tr>
                  <tr className="border-t border-border"><td className="px-4 py-3"><Code>500</Code></td><td className="px-4 py-3">Something went wrong on our side. Try again.</td></tr>
                </tbody>
              </table>
            </div>
            <ul className="space-y-2 text-[15px] text-muted">
              <li>• Invalid parameters don&apos;t cause errors: out-of-range numbers are clamped and unknown values fall back to the default.</li>
              <li>• Maximum sizes: text up to 100 paragraphs or 10,000 words; photos 3,000 × 3,000 px; placeholder images 4,000 px (SVG) or 2,000 px (PNG).</li>
            </ul>
          </Section>

          <Section id="fair-use" title="Fair use">
            <p className="text-[17px] text-muted">
              The API is free for development, testing and production. Please cache responses where you can; requests with a <Code>seed</Code> are made for
              this. Heavy automated traffic may be rate-limited. Need more? Email{" "}
              <a href={`mailto:${site.contactEmail}`} className="text-accent underline underline-offset-2">
                {site.contactEmail}
              </a>
              .
            </p>
          </Section>
        </div>
      </div>
    </>
  );
}
