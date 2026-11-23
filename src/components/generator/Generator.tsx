"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  DEFAULT_OPTIONS,
  ELEMENTS,
  FLAVOR_LIST,
  FORMATS,
  LENGTHS,
  LIMITS,
  UNITS,
  clampCount,
  generateLorem,
  parseOptions,
  randomSeed,
  render,
  renderPreviewHtml,
  serializeOptions,
  stats,
  type ElementKey,
  type LoremOptions,
  type Unit,
} from "@/lib/lorem";
import { QUICK_PRESETS } from "@/lib/presets";
import { useToast } from "../Toast";
import { CheckIcon, CopyIcon, DownloadIcon, HashIcon, LinkIcon, ListIcon, ParagraphIcon, RefreshIcon, SentenceIcon, WordsIcon } from "../icons";
import { Button, Chip, Field, Segmented, Switch, inputClass } from "./controls";

const STORAGE_KEY = "loremly:options:v1";
const STEP: Record<Unit, number> = { paragraphs: 1, sentences: 1, words: 10, lists: 1, characters: 10 };
const UNIT_LABELS: Record<Unit, string> = { paragraphs: "Paragraphs", sentences: "Sentences", words: "Words", lists: "Lists", characters: "Characters" };
const UNIT_ICONS: Record<Unit, typeof ParagraphIcon> = {
  paragraphs: ParagraphIcon,
  sentences: SentenceIcon,
  words: WordsIcon,
  lists: ListIcon,
  characters: HashIcon,
};
/** One-click amounts under the number box (155 = meta description, 280 = social post). */
const QUICK_COUNTS: Record<Unit, number[]> = {
  paragraphs: [1, 3, 5, 10],
  sentences: [1, 3, 5, 10],
  words: [10, 50, 100, 500],
  lists: [3, 5, 10],
  characters: [50, 155, 280, 500],
};
const FORMAT_LABELS: Record<LoremOptions["format"], string> = { text: "Text", html: "HTML", markdown: "Markdown", json: "JSON", jsx: "JSX" };

interface Props {
  /** Options this page starts with (preset landing pages pass their own). */
  initial?: Partial<LoremOptions>;
  /** Remember the visitor's last settings (homepage only). */
  persist?: boolean;
  /** Show the quick preset chips. */
  showPresets?: boolean;
}

export function Generator({ initial, persist = false, showPresets = true }: Props) {
  const startOptions = useMemo<LoremOptions>(() => {
    const merged = { ...DEFAULT_OPTIONS, ...initial };
    if (initial?.unit && initial.count === undefined) merged.count = LIMITS[initial.unit].default;
    return merged;
  }, [initial]);

  const [o, setO] = useState<LoremOptions>(startOptions);
  const [view, setView] = useState<"preview" | "source">("preview");
  const [countDraft, setCountDraft] = useState(String(startOptions.count));
  const [activePreset, setActivePreset] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const hydrated = useRef(false);
  const toast = useToast();

  /* ---------- restore from share link or last session ---------- */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    let restored: LoremOptions | null = null;
    if ([...params.keys()].some((k) => ["unit", "count", "flavor", "format", "seed", "elements", "length", "words", "start"].includes(k))) {
      restored = parseOptions(params, startOptions);
    } else if (persist) {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) restored = parseOptions(new URLSearchParams(raw), startOptions);
      } catch {}
    }
    if (restored) {
      // Settings come from the URL / localStorage, which only exist in the browser. Restoring them
      // after mount (instead of in the initial state) keeps the server and client HTML identical.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setO(restored);
      setCountDraft(String(restored.count));
    }
    hydrated.current = true;
  }, [persist, startOptions]);

  useEffect(() => {
    if (!persist || !hydrated.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, serializeOptions(o).toString());
    } catch {}
  }, [o, persist]);

  /* ---------- derived output ---------- */
  const result = useMemo(() => generateLorem(o), [o]);
  const output = useMemo(() => render(result, o.format), [result, o.format]);
  const previewHtml = useMemo(() => renderPreviewHtml(result), [result]);
  const st = useMemo(() => stats(result), [result]);

  const richFormat = o.format === "html" || o.format === "markdown" || o.format === "jsx";
  const showPreview = richFormat && view === "preview";

  /* ---------- updates ---------- */
  const update = useCallback((patch: Partial<LoremOptions>) => {
    setActivePreset(null);
    setO((prev) => {
      const next = { ...prev, ...patch };
      if (patch.unit && patch.unit !== prev.unit && patch.count === undefined) next.count = LIMITS[patch.unit].default;
      next.count = clampCount(next.unit, next.count);
      setCountDraft(String(next.count));
      return next;
    });
  }, []);

  const applyPreset = (id: string) => {
    const p = QUICK_PRESETS.find((x) => x.id === id);
    if (!p) return;
    setO((prev) => {
      const next = { ...prev, startWith: DEFAULT_OPTIONS.startWith, format: "text" as const, elements: [], ...p.options, flavor: prev.flavor };
      setCountDraft(String(next.count));
      return next;
    });
    setActivePreset(id);
    setView("preview");
  };

  const toggleElement = (key: ElementKey) =>
    update({ elements: o.elements.includes(key) ? o.elements.filter((e) => e !== key) : [...o.elements, key] });

  const regenerate = useCallback(() => setO((prev) => ({ ...prev, seed: randomSeed() })), []);

  /* ---------- actions ---------- */
  const copy = useCallback(async () => {
    let ok = true;
    try {
      if (showPreview && typeof ClipboardItem !== "undefined" && navigator.clipboard?.write) {
        // Rich editors (Docs, Notion) get formatted text; code editors get the source.
        await navigator.clipboard.write([
          new ClipboardItem({
            "text/html": new Blob([previewHtml], { type: "text/html" }),
            "text/plain": new Blob([output], { type: "text/plain" }),
          }),
        ]);
      } else {
        await navigator.clipboard.writeText(output);
      }
    } catch {
      const ta = document.createElement("textarea");
      ta.value = output;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      ok = document.execCommand("copy");
      ta.remove();
    }
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } else {
      toast("Copy failed. Select the text manually.");
    }
  }, [output, previewHtml, showPreview, toast]);

  const download = () => {
    const f = FORMATS.find((x) => x.id === o.format)!;
    const blob = new Blob([output], { type: `${f.mime};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `loremly-${o.unit}.${f.ext}`;
    a.click();
    URL.revokeObjectURL(url);
    toast(`Downloaded loremly-${o.unit}.${f.ext}`);
  };

  const share = async () => {
    const url = `${window.location.origin}${window.location.pathname}?${serializeOptions(o).toString()}`;
    window.history.replaceState(null, "", url);
    try {
      await navigator.clipboard.writeText(url);
      toast("Link copied. It opens this exact text.");
    } catch {
      toast("Link added to the address bar");
    }
  };

  /* ---------- keyboard shortcut: Ctrl/⌘ + Enter = new text ---------- */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        regenerate();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [regenerate]);

  const setCount = (n: number) => update({ count: n });
  const unitLabel = UNIT_LABELS[o.unit].toLowerCase();
  const hasMoreOptions = o.unit === "paragraphs" || o.unit === "lists";

  return (
    <section aria-label="Lorem ipsum generator" className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-[340px_minmax(0,1fr)]">
        {/* ------------------------- settings ------------------------- */}
        <div className="space-y-6 border-b border-border bg-surface-2/60 p-5 sm:p-6 lg:border-r lg:border-b-0">
          {showPresets && (
            <Field label="Quick start">
              <div className="flex flex-wrap gap-2">
                {QUICK_PRESETS.map((p) => (
                  <Chip key={p.id} active={activePreset === p.id} onClick={() => applyPreset(p.id)}>
                    {p.label}
                  </Chip>
                ))}
              </div>
            </Field>
          )}

          <Field label="What do you need?">
            {/* 3 tiles on the first row, 2 wider tiles on the second */}
            <div role="radiogroup" aria-label="What to generate" className="grid grid-cols-6 gap-2">
              {UNITS.map((u, i) => {
                const Icon = UNIT_ICONS[u.id];
                const active = o.unit === u.id;
                return (
                  <button
                    key={u.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => update({ unit: u.id })}
                    className={`${i < 3 ? "col-span-2" : "col-span-3"} flex flex-col items-center justify-center gap-1 rounded-xl border px-1 py-2.5 text-[13px] font-medium transition ${
                      active
                        ? "border-accent bg-accent-soft text-accent shadow-sm"
                        : "border-border bg-surface text-muted hover:border-border-strong hover:text-text"
                    }`}
                  >
                    <Icon width={18} height={18} />
                    {UNIT_LABELS[u.id]}
                  </button>
                );
              })}
            </div>
          </Field>

          <Field label={`Number of ${unitLabel}`} htmlFor="lorem-count" hint={`1–${LIMITS[o.unit].max.toLocaleString("en-US")}`}>
            <div className="flex h-11 items-stretch overflow-hidden rounded-xl border border-border bg-surface focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20">
              <button
                type="button"
                aria-label="Decrease"
                onClick={() => setCount(o.count - STEP[o.unit])}
                className="w-12 text-xl text-muted transition hover:bg-surface-2 hover:text-text"
              >
                −
              </button>
              <input
                id="lorem-count"
                type="number"
                inputMode="numeric"
                min={LIMITS[o.unit].min}
                max={LIMITS[o.unit].max}
                value={countDraft}
                onChange={(e) => {
                  setCountDraft(e.target.value);
                  const n = Number(e.target.value);
                  if (e.target.value !== "" && Number.isFinite(n)) {
                    setActivePreset(null);
                    setO((prev) => ({ ...prev, count: clampCount(prev.unit, n) }));
                  }
                }}
                onBlur={() => setCountDraft(String(o.count))}
                className="min-w-0 flex-1 border-x border-border bg-transparent text-center text-lg font-semibold tabular-nums outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
              <button
                type="button"
                aria-label="Increase"
                onClick={() => setCount(o.count + STEP[o.unit])}
                className="w-12 text-xl text-muted transition hover:bg-surface-2 hover:text-text"
              >
                +
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
              <span className="text-xs text-muted">Quick:</span>
              {QUICK_COUNTS[o.unit].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setCount(n)}
                  aria-pressed={o.count === n}
                  className={`min-w-9 rounded-lg border px-2 py-1 text-xs font-medium tabular-nums transition ${
                    o.count === n ? "border-accent bg-accent-soft text-accent" : "border-border bg-surface text-muted hover:border-border-strong hover:text-text"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </Field>

          <hr className="border-border" />

          <Field label="Text style" htmlFor="lorem-flavor">
            <select
              id="lorem-flavor"
              value={o.flavor}
              onChange={(e) => update({ flavor: e.target.value as LoremOptions["flavor"] })}
              className={`${inputClass} h-11 cursor-pointer`}
            >
              {FLAVOR_LIST.map((f) => (
                <option key={f.id} value={f.id}>{f.name}</option>
              ))}
            </select>
            <p className="text-xs text-muted">{FLAVOR_LIST.find((f) => f.id === o.flavor)?.description}</p>
          </Field>

          {o.flavor === "custom" && (
            <Field label="Your words" htmlFor="custom-words" hint="separate with spaces or commas">
              <textarea
                id="custom-words"
                rows={3}
                value={o.customWords}
                placeholder="apple, river, cloud, story…"
                onChange={(e) => update({ customWords: e.target.value })}
                className={`${inputClass} resize-y py-2.5`}
              />
            </Field>
          )}

          {(o.unit === "paragraphs" || o.unit === "sentences" || o.unit === "characters") && (
            <Field label="Length">
              <Segmented label="Length" value={o.length} options={LENGTHS} onChange={(length) => update({ length })} />
            </Field>
          )}

          <Switch
            checked={o.startWith}
            onChange={(startWith) => update({ startWith })}
            label={o.flavor === "latin" ? "Start with “Lorem ipsum…”" : "Start with the classic opening line"}
            disabled={o.flavor === "custom"}
          />

          {hasMoreOptions && (
            <details className="group rounded-xl border border-border bg-surface" open={o.elements.length > 0 || undefined}>
              <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-medium">
                <span>
                  More options
                  {o.elements.length > 0 && <span className="ml-2 text-xs font-normal text-accent">{o.elements.length} on</span>}
                </span>
                <svg className="text-muted transition-transform group-open:rotate-180" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </summary>
              <div className="space-y-3.5 border-t border-border px-4 py-4">
                {o.unit === "lists" ? (
                  <Switch
                    checked={o.elements.includes("ol") && !o.elements.includes("ul")}
                    onChange={(v) => update({ elements: v ? ["ol"] : [] })}
                    label="Numbered list"
                  />
                ) : (
                  <>
                    <p className="text-xs text-muted">Add HTML elements to the paragraphs:</p>
                    {ELEMENTS.map((el) => (
                      <Switch key={el.id} checked={o.elements.includes(el.id)} onChange={() => toggleElement(el.id)} label={el.label} />
                    ))}
                  </>
                )}
              </div>
            </details>
          )}
        </div>

        {/* -------------------------- result -------------------------- */}
        <div className="flex min-w-0 flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
            <div className="-mx-1 max-w-full overflow-x-auto px-1 [scrollbar-width:none]">
              <Segmented
                label="Format"
                className="w-max"
                value={o.format}
                options={FORMATS.map((f) => ({ id: f.id, label: FORMAT_LABELS[f.id], title: f.label }))}
                onChange={(format) => update({ format })}
              />
            </div>
            <div className="flex items-center gap-2">
              <Button label="Download" onClick={download} iconOnly>
                <DownloadIcon />
              </Button>
              <Button label="Copy share link" onClick={share} iconOnly>
                <LinkIcon />
              </Button>
              <Button label="New text" onClick={regenerate}>
                <RefreshIcon width={16} height={16} /> <span className="hidden sm:inline">New text</span>
              </Button>
              <Button label="Copy" onClick={copy} variant="primary">
                {copied ? <CheckIcon width={16} height={16} /> : <CopyIcon width={16} height={16} />}
                {copied ? "Copied!" : "Copy"}
              </Button>
            </div>
          </div>

          {richFormat && (
            <div className="flex items-center gap-1 border-b border-border px-4 py-2 text-sm sm:px-5">
              {(["preview", "source"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={view === v}
                  onClick={() => setView(v)}
                  className={`rounded-lg px-3 py-1.5 transition ${view === v ? "bg-accent-soft font-medium text-accent" : "text-muted hover:text-text"}`}
                >
                  {v === "preview" ? "Preview" : "Code"}
                </button>
              ))}
            </div>
          )}

          {/* absolute inner box: long output scrolls instead of stretching the layout */}
          <div className="relative min-h-[420px] flex-1 lg:min-h-[520px]">
            <div className="absolute inset-0 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6" tabIndex={0} role="region" aria-label="Generated text">
              <div key={`${o.seed}|${o.format}|${o.flavor}|${o.unit}|${view}`} className="animate-fade-in">
                {showPreview ? (
                  <div className="lorem-prose" dangerouslySetInnerHTML={{ __html: previewHtml }} />
                ) : o.format === "text" ? (
                  <div className="lorem-prose whitespace-pre-wrap">{output}</div>
                ) : (
                  <pre className="font-mono text-[13px] leading-relaxed whitespace-pre-wrap break-words text-text">{output}</pre>
                )}
              </div>
            </div>
          </div>

          <p className="border-t border-border px-4 py-3 text-sm text-muted sm:px-5">
            <span className="font-medium text-text tabular-nums">{st.words.toLocaleString("en-US")}</span> words ·{" "}
            <span className="font-medium text-text tabular-nums">{st.characters.toLocaleString("en-US")}</span> characters
          </p>
        </div>
      </div>
    </section>
  );
}
