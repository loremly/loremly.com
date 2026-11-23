import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = pageMetadata({
  title: "What Is Lorem Ipsum?",
  description:
    "Where Lorem Ipsum comes from, what it means, the standard passage, the original Cicero text, and when to use placeholder text and when not to.",
  path: "/what-is-lorem-ipsum",
});

const STANDARD =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";

const CICERO =
  "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit…";

export default function WhatIsLoremIpsum() {
  return (
    <>
      <PageHeader
        title="What Is Lorem Ipsum?"
        intro="The world's most-used placeholder text: where it comes from, what it means, and when to use it."
        crumbs={[{ href: "/what-is-lorem-ipsum", label: "What Is Lorem Ipsum?" }]}
      />
      <article className="content-prose mx-auto max-w-3xl px-4 pt-8 sm:px-6">
        <p>
          <strong>Lorem Ipsum</strong> is dummy text that designers, developers and publishers use to fill a layout before the final copy exists. It
          looks like ordinary prose, with words of varied length, sentences and paragraphs, but it is meaningless. Readers judge the design rather
          than the words.
        </p>

        <h2>The standard passage</h2>
        <blockquote>{STANDARD}</blockquote>

        <h2>Where does it come from?</h2>
        <p>
          Lorem Ipsum is not random. It is a scrambled, shortened version of a passage from sections 1.10.32–33 of{" "}
          <em>De Finibus Bonorum et Malorum</em> (“On the Ends of Good and Evil”), a treatise on ethics written by the Roman statesman Marcus
          Tullius Cicero in 45 BC. The words “lorem ipsum” come from the middle of the word <em>dolorem ipsum</em> (“pain itself”).
        </p>
        <p>The original Latin reads:</p>
        <blockquote>{CICERO}</blockquote>
        <p>
          In H. Rackham&apos;s 1914 English translation, the key line reads: “Nor again is there anyone who loves or pursues or desires to obtain
          pain of itself, because it is pain…”
        </p>
        <p>
          The text is widely said to have entered typesetting as filler centuries ago. It became widespread with Letraset dry-transfer sheets in the
          1960s and later with desktop publishing software. Today it is built into design tools, page builders and code editors everywhere.
        </p>

        <h2>Does Lorem Ipsum mean anything?</h2>
        <p>
          Not really. Because words were cut, dropped and altered, the standard passage is not grammatical Latin. That is the point: it keeps the
          look of a real language without carrying any message.
        </p>

        <h2>When should you use placeholder text?</h2>
        <ul>
          <li><strong>Early layout work:</strong> to judge typography, spacing and hierarchy before copy is written.</li>
          <li><strong>Templates and themes:</strong> to show how a CMS, blog or e-commerce template handles real-length content.</li>
          <li><strong>Testing:</strong> to check overflow, truncation, line clamping and responsive behaviour. Use exact word or character counts for this.</li>
          <li><strong>Fixtures and seed data:</strong> to fill databases, Storybook stories and API mocks.</li>
        </ul>

        <h2>When should you avoid it?</h2>
        <ul>
          <li><strong>Content-first design:</strong> if the message drives the layout, draft real copy early.</li>
          <li><strong>Client reviews:</strong> Latin can distract or confuse. Try{" "}
            <Link href="/english-placeholder-text">readable English placeholder text</Link> instead.</li>
          <li><strong>Launch:</strong> search “lorem” across your site before going live. Leftover filler text is a common and embarrassing bug.</li>
        </ul>

        <h2>Generate your own</h2>
        <p>
          Use the <Link href="/">Loremly generator</Link> to create Lorem Ipsum by paragraph, sentence, word, list item or exact character count,
          with HTML, Markdown, JSON or JSX output, or call the <Link href="/docs">free API</Link>.
        </p>
      </article>
    </>
  );
}
