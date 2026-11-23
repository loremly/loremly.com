import Link from "next/link";
import { Faq, JsonLd, faqJsonLd } from "@/components/Faq";
import { GeneratorCard } from "@/components/GeneratorCard";
import { Generator } from "@/components/generator/Generator";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";
import { BENEFITS, HOME_FAQ, USES } from "@/lib/content";
import { PRESETS } from "@/lib/presets";
import { site } from "@/lib/site";

const STANDARD_PASSAGE =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: site.name,
          url: site.url,
          description: site.description,
          applicationCategory: "DesignApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }}
      />
      <JsonLd data={faqJsonLd(HOME_FAQ)} />

      {/* Hero + tool */}
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Lorem Ipsum Generator</h1>
          <p className="mx-auto mt-3 max-w-2xl text-lg leading-relaxed text-pretty text-muted">
            Create free placeholder text in seconds. Pick how much you need, then copy it.
          </p>
        </div>
        <div className="mt-8">
          <Generator persist />
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-20 px-4 pt-16 sm:px-6 sm:space-y-24">
        {/* Benefits */}
        <section aria-label="Why use Loremly">
          <ul className="grid gap-6 sm:grid-cols-3">
            {BENEFITS.map((b) => (
              <li key={b.title} className="flex gap-3">
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                  <CheckIcon width={16} height={16} />
                </span>
                <div>
                  <h2 className="text-base font-semibold">{b.title}</h2>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted">{b.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Placeholder images promo */}
        <Link
          href="/placeholder-images"
          className="group flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-accent-soft/50 p-6 transition hover:border-accent sm:flex-row sm:items-center sm:p-8"
        >
          <div>
            <p className="text-sm font-semibold text-accent">New</p>
            <h2 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">Need placeholder images too?</h2>
            <p className="mt-1 text-muted">Real photos, illustrations or simple color boxes in any size. Lorem Ipsum for photos.</p>
          </div>
          <span className="btn-primary inline-flex h-11 shrink-0 items-center gap-2 rounded-xl px-5 text-[15px] font-medium">
            Open image generator <ArrowRightIcon width={16} height={16} />
          </span>
        </Link>

        {/* About Loremly + About Lorem Ipsum */}
        <section className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">About Loremly</h2>
            <div className="mt-4 space-y-4 text-[17px] leading-[1.8] text-muted">
              <p>
                <strong className="font-semibold text-text">Loremly</strong> is a free online <strong className="font-semibold text-text">Lorem Ipsum generator</strong> for
                designers, developers, writers and marketers. Use it to create <strong className="font-semibold text-text">dummy text</strong>,{" "}
                <strong className="font-semibold text-text">placeholder text</strong> and <strong className="font-semibold text-text">filler text</strong> for websites,
                apps, mockups and print layouts.
              </p>
              <p>
                Generate paragraphs, sentences, words or list items, or set an exact character count. Then copy the result as plain text, HTML, Markdown,
                JSON or JSX. Under More options you can add real HTML elements such as headings, lists, links and tables to test how your design handles real
                content.
              </p>
              <p>
                Need something besides Latin? Choose readable English or a themed style such as Corporate, Tech, Foodie or Space, or paste your own words.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">What Is Lorem Ipsum?</h2>
            <div className="mt-4 space-y-4 text-[17px] leading-[1.8] text-muted">
              <p>
                <strong className="font-semibold text-text">Lorem Ipsum</strong> is the standard dummy text of the printing and web design industry. It is a scrambled
                passage from <em>De Finibus Bonorum et Malorum</em>, written by the Roman philosopher Cicero in 45 BC.
              </p>
              <blockquote className="rounded-xl border-l-4 border-accent bg-surface-2 px-5 py-4 text-[15px] leading-relaxed text-text italic">
                “{STANDARD_PASSAGE}”
              </blockquote>
              <p>
                Lorem Ipsum looks like ordinary writing, with natural word lengths and paragraph shapes, so people judge the layout instead of reading the words.
                That&apos;s why it&apos;s still the most popular placeholder text in the world.
              </p>
              <Link href="/what-is-lorem-ipsum" className="inline-flex items-center gap-1 font-medium text-accent hover:underline">
                Read the full history of Lorem Ipsum <ArrowRightIcon width={15} height={15} />
              </Link>
            </div>
          </div>
        </section>

        {/* How to use + common uses */}
        <section className="grid gap-12 rounded-3xl bg-surface-2 p-6 sm:p-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">How to use the Lorem Ipsum generator</h2>
            <ol className="mt-6 space-y-5">
              {[
                ["Choose what to generate", "Paragraphs, sentences, words, lists or characters, then set how many."],
                ["Pick a text style and format", "Classic Lorem Ipsum or another style, as plain text, HTML, Markdown, JSON or JSX."],
                ["Copy or download", "Press Copy to put the text on your clipboard, or download it as a file."],
              ].map(([title, body], i) => (
                <li key={title} className="flex gap-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-sm font-semibold text-accent-fg">{i + 1}</span>
                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-0.5 text-[15px] leading-relaxed text-muted">{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Where to use placeholder text</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {USES.map((u) => (
                <li key={u} className="flex items-start gap-2.5 text-[15px] leading-snug">
                  <CheckIcon width={18} height={18} className="mt-px shrink-0 text-accent" />
                  {u}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Generators */}
        <section aria-labelledby="generators-title">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="generators-title" className="text-2xl font-bold tracking-tight sm:text-3xl">More Lorem Ipsum generators</h2>
              <p className="mt-2 text-muted">Ready-made generators for common jobs. You can change every setting.</p>
            </div>
            <Link href="/generators" className="inline-flex items-center gap-1 font-medium text-accent hover:underline">
              See all {PRESETS.length} <ArrowRightIcon width={15} height={15} />
            </Link>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PRESETS.slice(0, 9).map((p) => (
              <li key={p.slug}>
                <GeneratorCard preset={p} />
              </li>
            ))}
          </ul>
        </section>

        <div className="mx-auto max-w-3xl">
          <Faq items={HOME_FAQ} title="Frequently asked questions about Lorem Ipsum" />
        </div>
      </div>
    </>
  );
}
