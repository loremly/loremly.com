import type { Metadata } from "next";
import { BlogList } from "@/components/BlogList";
import { PageHeader } from "@/components/PageHeader";
import { getPosts, toMeta } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Blog",
    description: "Guides and tips on placeholder text, Lorem Ipsum, placeholder images and design workflows.",
    path: "/blog",
  }),
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/rss.xml" } },
};

export default function BlogPage() {
  const posts = getPosts();
  return (
    <>
      <PageHeader
        title="Blog"
        intro="Guides and tips on placeholder text, images and design workflows."
        crumbs={[{ href: "/blog", label: "Blog" }]}
      />
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        {posts.length === 0 ? (
          <p className="text-muted">No posts yet.</p>
        ) : (
          <BlogList posts={posts.map(toMeta)} />
        )}
      </div>
    </>
  );
}
