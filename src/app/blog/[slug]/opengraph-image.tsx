import { getPost, getPosts } from "@/lib/blog";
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
    eyebrow: "Blog",
    title: post?.title ?? "Loremly Blog",
    pills: post ? [`${post.readingMinutes} min read`] : [],
  });
}
