/* eslint-disable @next/next/no-img-element -- cover comes from our own image API */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AuthorAvatar, BlogCard, TagPill } from "@/components/BlogCard";
import { JsonLd } from "@/components/Faq";
import { ArrowRightIcon } from "@/components/icons";
import { ShareButtons } from "@/components/ShareButtons";
import { formatDate, getPost, getPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const base = pageMetadata({ title: post.title, description: post.description, path: `/blog/${post.slug}` });
  return {
    ...base,
    authors: [{ name: post.author }],
    openGraph: { ...base.openGraph, type: "article", publishedTime: post.date, authors: [post.author], tags: [post.tag] },
  };
}

export default async function BlogPostPage({ params }: Params) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const url = `${site.url}/blog/${post.slug}`;
  const related = getPosts().filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          author: { "@type": "Organization", name: post.author },
          publisher: { "@type": "Organization", name: site.name, url: site.url },
          mainEntityOfPage: url,
          image: `${site.url}/blog/${post.slug}/opengraph-image`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: site.url },
            { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
            { "@type": "ListItem", position: 3, name: post.title, item: url },
          ],
        }}
      />

      {/* ------------------------------- header ------------------------------- */}
      <header className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-10">
        <nav aria-label="Breadcrumb">
          <ol className="mx-auto flex max-w-3xl min-w-0 items-center justify-center gap-1.5 text-sm text-muted">
            <li className="shrink-0">
              <Link href="/" className="hover:text-accent">Home</Link>
            </li>
            <li aria-hidden className="shrink-0 text-faint">/</li>
            <li className="shrink-0">
              <Link href="/blog" className="hover:text-accent">Blog</Link>
            </li>
            <li aria-hidden className="shrink-0 text-faint">/</li>
            <li className="min-w-0 truncate text-text" aria-current="page" title={post.title}>
              {post.title}
            </li>
          </ol>
        </nav>
        <div className="mx-auto mt-8 max-w-5xl text-center">
          <TagPill tag={post.tag} />
          <h1 className="mt-4 text-3xl leading-tight font-bold tracking-tight sm:text-[2.6rem]">{post.title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-pretty text-muted sm:text-xl">{post.description}</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-left text-sm">
            <AuthorAvatar size={40} />
            <div className="leading-tight">
              <p className="font-semibold text-text">{post.author}</p>
              <p className="text-muted">
                <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
              </p>
            </div>
          </div>
        </div>
        <div className="mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-surface-2 sm:aspect-[21/9]">
          <img src={post.cover} alt="" width={1200} height={675} className="h-full w-full object-cover" />
        </div>
      </header>

      {/* -------------------------------- body -------------------------------- */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 pt-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_260px]">
        <div className="min-w-0">
          {/* Post HTML comes from our own Markdown files in content/blog. */}
          <article className="content-prose max-w-3xl [&_h2]:scroll-mt-24 [&_h3]:scroll-mt-24" dangerouslySetInnerHTML={{ __html: post.html }} />

          {/* share (mobile) */}
          <div className="mt-10 flex items-center gap-3 lg:hidden">
            <span className="text-sm font-medium">Share</span>
            <ShareButtons url={url} title={post.title} />
          </div>

          {/* author box */}
          <section aria-label="About the author" className="mt-12 flex max-w-3xl gap-4 rounded-2xl border border-border bg-surface p-6">
            <AuthorAvatar size={48} />
            <div>
              <p className="text-sm text-muted">Written by</p>
              <p className="font-semibold">{post.author}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-muted">
                We build Loremly, the free Lorem Ipsum and placeholder image generator, and write about design and development workflows.
              </p>
            </div>
          </section>
        </div>

        {/* sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-6">
            {post.toc.length > 1 && (
              <nav aria-label="On this page">
                <p className="mb-3 text-xs font-semibold tracking-wider text-faint uppercase">On this page</p>
                <ul className="space-y-1 border-l border-border">
                  {post.toc.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="-ml-px block border-l border-transparent py-1 pl-4 text-sm text-muted transition hover:border-accent hover:text-text">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            <div>
              <p className="mb-3 text-xs font-semibold tracking-wider text-faint uppercase">Share</p>
              <ShareButtons url={url} title={post.title} />
            </div>
            <div className="rounded-2xl border border-border bg-accent-soft/60 p-5">
              <p className="font-semibold">Need placeholder text?</p>
              <p className="mt-1 text-sm text-muted">Generate paragraphs, words or exact characters in one click.</p>
              <Link href="/" className="btn-primary mt-4 inline-flex h-9 items-center rounded-lg px-4 text-sm font-medium">
                Open generator
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {/* related */}
      {related.length > 0 && (
        <section aria-labelledby="related-title" className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <h2 id="related-title" className="text-2xl font-bold tracking-tight">More from the blog</h2>
            <Link href="/blog" className="inline-flex items-center gap-1 text-[15px] font-medium text-accent hover:underline">
              All posts <ArrowRightIcon width={15} height={15} />
            </Link>
          </div>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <BlogCard post={p} headingLevel="h3" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
