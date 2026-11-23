/* eslint-disable @next/next/no-img-element -- covers come from our own image API */
import Link from "next/link";
import type { PostMeta } from "@/lib/blog";

export function AuthorAvatar({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden className="shrink-0">
      <rect width="32" height="32" rx="16" fill="var(--accent)" />
      <path d="M12 10v12h9" stroke="var(--accent-fg)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="20.5" cy="12.5" r="2" fill="var(--accent-fg)" />
    </svg>
  );
}

export function TagPill({ tag }: { tag: string }) {
  return <span className="inline-block rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent">{tag}</span>;
}

/** Blog post "box": cover, tag, title, excerpt, author + date. */
export function BlogCard({ post, headingLevel: H = "h2" }: { post: PostMeta; headingLevel?: "h2" | "h3" }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-md"
    >
      <div className="aspect-[16/9] overflow-hidden border-b border-border bg-surface-2">
        <img
          src={post.cover}
          alt=""
          width={1200}
          height={675}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div>
          <TagPill tag={post.tag} />
        </div>
        <H className="mt-3 text-lg leading-snug font-bold tracking-tight group-hover:text-accent">{post.title}</H>
        <p className="mt-2 line-clamp-3 flex-1 text-[15px] leading-relaxed text-muted">{post.description}</p>
      </div>
    </Link>
  );
}
