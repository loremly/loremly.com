import { getPost, getPosts } from "@/lib/blog";
import { BLOG } from "@/lib/blog-labels";
import { OG_SIZE, renderOg } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Loremly blog post";

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export default async function OgImage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  return renderOg({
    eyebrow: BLOG.title,
    title: post?.title ?? "Loremly Blog",
    pills: post ? [BLOG.minRead(post.readingMinutes)] : [],
  });
}
