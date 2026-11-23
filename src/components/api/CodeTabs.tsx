"use client";

import { useMemo, useState } from "react";
import { highlight } from "@/lib/highlight";
import { useToast } from "../Toast";
import { CheckIcon, CopyIcon } from "../icons";

export interface CodeTab {
  id: string;
  label: string;
  code: string;
}

/** Code example with language tabs and a copy button. */
export function CodeTabs({ tabs, title }: { tabs: CodeTab[]; title?: string }) {
  const [active, setActive] = useState(tabs[0]?.id);
  const [copied, setCopied] = useState(false);
  const toast = useToast();
  const tab = tabs.find((t) => t.id === active) ?? tabs[0];
  const html = useMemo(() => highlight(tab.code, tab.id), [tab.code, tab.id]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(tab.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      toast("Copy failed. Select the code manually.");
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-code">
      <div className="flex items-center justify-between gap-2 border-b border-border bg-surface-2 px-2">
        <div className="flex items-center gap-1 overflow-x-auto [scrollbar-width:none]" role="tablist" aria-label={title ?? "Code example"}>
          {title && <span className="mr-2 shrink-0 pl-2 text-xs font-medium text-muted">{title}</span>}
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={t.id === tab.id}
              onClick={() => setActive(t.id)}
              className={`shrink-0 border-b-2 px-3 py-2.5 text-sm transition ${
                t.id === tab.id ? "border-accent font-medium text-text" : "border-transparent text-muted hover:text-text"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={copy}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted transition hover:bg-surface hover:text-text"
        >
          {copied ? <CheckIcon width={14} height={14} /> : <CopyIcon width={14} height={14} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="hljs overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-text">
        {/* highlight.js escapes the code, so this HTML is safe */}
        <code dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
    </div>
  );
}
