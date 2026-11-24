"use client";

import { BLOG } from "@/lib/blog-labels";
import { useToast } from "./Toast";
import { LinkIcon } from "./icons";

/** Share a blog post: copy link, X and LinkedIn. */
export function ShareButtons({ url, title }: { url: string; title: string }) {
  const toast = useToast();
  const enc = encodeURIComponent;
  const btn =
    "grid size-9 place-items-center rounded-lg border border-border bg-surface text-muted transition hover:border-accent hover:text-accent";
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        className={btn}
        aria-label={BLOG.copyLink}
        title={BLOG.copyLink}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            toast(BLOG.linkCopied);
          } catch {
            toast(BLOG.copyFailed);
          }
        }}
      >
        <LinkIcon width={16} height={16} />
      </button>
      <a className={btn} aria-label="Share on X" title="Share on X" target="_blank" rel="noopener noreferrer" href={`https://x.com/intent/post?url=${enc(url)}&text=${enc(title)}`}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      </a>
      <a
        className={btn}
        aria-label="Share on LinkedIn"
        title="Share on LinkedIn"
        target="_blank"
        rel="noopener noreferrer"
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      </a>
    </div>
  );
}
