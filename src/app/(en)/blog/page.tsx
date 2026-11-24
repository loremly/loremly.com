import type { Metadata } from "next";
import { BlogList } from "@/components/BlogList";
import { PageHeader } from "@/components/PageHeader";
import { getPosts, toMeta } from "@/lib/blog";
import { BLOG } from "@/lib/blog-labels";
import { pageMetadata } from "@/lib/seo";

const base = pageMetadata({ title: BLOG.title, description: BLOG.description, path: "/blog" });

export const metadata: Metadata = {
  ...base,
  alternates: { ...base.alternates, types: { "application/rss+xml": "/blog/rss.xml" } },
};

export default function BlogPage() {
  const posts = getPosts();
  return (
    <>
      <PageHeader title={BLOG.title} intro={BLOG.intro} crumbs={[{ href: "/blog", label: BLOG.title }]} />
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        {posts.length === 0 ? <p className="text-muted">{BLOG.noPosts}</p> : <BlogList posts={posts.map(toMeta)} />}
      </div>
    </>
  );
}
