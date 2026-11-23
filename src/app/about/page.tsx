import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Loremly is a free Lorem Ipsum generator for designers, developers and writers. Learn what it does, who it's for and how it protects your privacy.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Loremly"
        intro="A free, simple Lorem Ipsum generator for anyone who needs placeholder text."
        crumbs={[{ href: "/about", label: "About" }]}
      />
      <article className="content-prose mx-auto max-w-3xl px-4 pt-8 sm:px-6">
        <h2>What is Loremly?</h2>
        <p>
          <strong>Loremly</strong> is a free online <strong>Lorem Ipsum generator</strong>. It creates dummy text, placeholder text and filler text for
          websites, apps, mockups, documents and print layouts. There is no account to create and nothing to install. Open the page, choose what you need
          and copy it.
        </p>

        <h2>Who is it for?</h2>
        <ul>
          <li><strong>Designers</strong> filling layouts in Figma, Sketch or Adobe XD before the final copy is ready.</li>
          <li><strong>Developers</strong> building templates and themes, or needing sample data for tests.</li>
          <li><strong>Writers and marketers</strong> planning pages, emails and social posts with exact length limits.</li>
          <li><strong>Students and teachers</strong> learning design, typography and web development.</li>
        </ul>

        <h2>What makes it different?</h2>
        <ul>
          <li><strong>Exact lengths:</strong> get an exact number of paragraphs, sentences, words, list items or characters.</li>
          <li><strong>Many formats:</strong> copy or download plain text, HTML, Markdown, JSON or JSX.</li>
          <li><strong>Real content elements:</strong> add headings, lists, links, quotes, code blocks and tables to test your design.</li>
          <li><strong>More than Latin:</strong> choose readable English, a themed style, or your own words.</li>
          <li><strong>Shareable results:</strong> share a link that opens exactly the same text.</li>
          <li>
            <strong>Free API:</strong> developers can generate text from their own code. See the <Link href="/docs">API docs</Link>.
          </li>
        </ul>

        <h2>Your privacy</h2>
        <p>
          Text is generated in your browser. Your settings and any custom words you type stay on your device and are never uploaded. Read our{" "}
          <Link href="/privacy">privacy policy</Link> for details.
        </p>

        <h2>Contact us</h2>
        <p>
          Have an idea, found a bug, or want to say hello? Email us at <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
        </p>

        <p>
          <Link href="/">Start generating Lorem Ipsum →</Link>
        </p>
      </article>
    </>
  );
}
