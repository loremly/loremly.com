import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Faq, JsonLd, faqJsonLd } from "@/components/Faq";
import { ImageGenerator } from "@/components/generator/ImageGenerator";
import { PageHeader } from "@/components/PageHeader";
import { IMAGE_FAQ } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Placeholder Image Generator",
  description:
    "Free placeholder images in any size: real photos (nature, city, food, animals and more), generated illustrations, or solid-color images with your own text. Copy a URL, HTML or Markdown.",
  path: "/placeholder-images",
});


export default function PlaceholderImagesPage() {
  const api = `${site.url}/api/v1`;
  return (
    <>
      <JsonLd data={faqJsonLd(IMAGE_FAQ)} />
      <PageHeader
        title="Placeholder Image Generator"
        intro="Lorem Ipsum for photos. Get a real photo, an illustration or a simple color placeholder in any size, then copy the link."
        crumbs={[{ href: "/placeholder-images", label: "Placeholder Images" }]}
      />

      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        <ImageGenerator />
      </div>

      <div className="mx-auto max-w-6xl space-y-20 px-4 pt-16 sm:px-6">
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Use it straight from a URL</h2>
            <p className="mt-3 text-muted">
              Every image is a link you can paste anywhere: HTML, CSS, Markdown, Figma or your code. Change the numbers in the link to change the size.
            </p>
            <div className="content-prose mt-6">
              <pre><code>{`<!-- 600 × 400 nature photo, same every time -->
<img src="${api}/photo?w=600&h=400&seed=hero&category=nature">

<!-- random black & white photo -->
<img src="${api}/photo?w=600&h=400&grayscale=1">

<!-- generated illustration -->
<img src="${api}/photo?w=600&h=400&type=illustration&style=waves">

<!-- grey box that says 600 × 400 -->
<img src="${api}/image?w=600&h=400">`}</code></pre>
            </div>
            <p className="mt-4 text-[15px] text-muted">
              Building something bigger? See every option in the <Link href="/docs#image" className="text-accent underline underline-offset-2">API docs</Link>.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Which type should I use?</h2>
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-border bg-surface p-5">
                <h3 className="font-semibold">Photo</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">
                  Best for realistic mockups, landing pages, blog cards and client presentations. Pick a category such as nature, city, food or
                  animals. Add black &amp; white or blur for backgrounds.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-surface p-5">
                <h3 className="font-semibold">Illustration</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">
                  Best for hero sections, cards and app screens that need color without a real-world subject. Landscapes, soft gradients, waves
                  and geometric shapes, also available as SVG.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-surface p-5">
                <h3 className="font-semibold">Solid color</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">
                  Best for wireframes, documentation and layout testing. The image shows its own size, or your text, so everyone can see what goes
                  where. Fast, lightweight and works offline as a downloaded SVG.
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-3xl">
          <Faq items={IMAGE_FAQ} title="Placeholder image FAQ" />
        </div>
      </div>
    </>
  );
}
