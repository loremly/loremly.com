"use client";

import { useState } from "react";
import type { PostMeta } from "@/lib/blog";
import { BlogCard } from "./BlogCard";

/** Blog grid with topic filter chips. All posts are rendered for search engines; chips only hide cards. */
export function BlogList({ posts }: { posts: PostMeta[] }) {
  const tags = [...new Set(posts.map((p) => p.tag))].sort();
  const [active, setActive] = useState<string | null>(null);
  const counts = Object.fromEntries(tags.map((t) => [t, posts.filter((p) => p.tag === t).length]));

  const chip = (label: string, value: string | null, count: number) => (
    <button
      key={label}
      type="button"
      aria-pressed={active === value}
      onClick={() => setActive(value)}
      className={`rounded-full border px-3.5 py-1.5 text-sm transition ${
        active === value ? "border-accent bg-accent-soft font-medium text-accent" : "border-border bg-surface text-muted hover:border-border-strong hover:text-text"
      }`}
    >
      {label} <span className={active === value ? "text-accent/70" : "text-faint"}>{count}</span>
    </button>
  );

  return (
    <>
      {tags.length > 1 && (
        <div role="group" aria-label="Filter by topic" className="mb-8 flex flex-wrap gap-2">
          {chip("All", null, posts.length)}
          {tags.map((t) => chip(t, t, counts[t]))}
        </div>
      )}
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <li key={p.slug} hidden={active !== null && p.tag !== active}>
            <BlogCard post={p} />
          </li>
        ))}
      </ul>
    </>
  );
}
