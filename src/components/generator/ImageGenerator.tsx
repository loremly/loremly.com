"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};
import {
  DEFAULT_PHOTO,
  DEFAULT_PLACEHOLDER,
  IMAGE_LIMITS,
  PHOTO_CATEGORIES,
  SIZE_PRESETS,
  cleanHex,
  cleanSeed,
  loremlyImageUrl,
  loremlyPhotoUrl,
  type PhotoOptions,
  type PlaceholderOptions,
} from "@/lib/images";
import { randomSeed } from "@/lib/lorem";
import { SCENE_STYLES } from "@/lib/scenes";
import { site } from "@/lib/site";
import { useToast } from "../Toast";
import { CopyIcon, DiceIcon, DownloadIcon, RefreshIcon } from "../icons";
import { Button, Chip, Field, Segmented, Switch, inputClass } from "./controls";

type Kind = "photo" | "illustration" | "solid";
type CopyAs = "url" | "html" | "markdown";

interface Props {
  initialKind?: Kind;
}

export function ImageGenerator({ initialKind = "photo" }: Props) {
  const [kind, setKind] = useState<Kind>(initialKind);
  const [width, setWidth] = useState(DEFAULT_PHOTO.width);
  const [height, setHeight] = useState(DEFAULT_PHOTO.height);
  const [photo, setPhoto] = useState<Omit<PhotoOptions, "width" | "height">>(DEFAULT_PHOTO);
  const [solid, setSolid] = useState<Omit<PlaceholderOptions, "width" | "height">>(DEFAULT_PLACEHOLDER);
  const [copyAs, setCopyAs] = useState<CopyAs>("url");
  const [nonce, setNonce] = useState(0);
  const [loading, setLoading] = useState(true);
  // Site origin for the copyable URLs: the real one in the browser, the configured one on the server.
  const base = useSyncExternalStore(noopSubscribe, () => window.location.origin, () => site.url);
  const toast = useToast();


  const isPicture = kind !== "solid";
  const max = isPicture ? IMAGE_LIMITS.maxPhoto : solid.format === "png" ? IMAGE_LIMITS.maxPng : IMAGE_LIMITS.maxSvg;
  const w = Math.min(Math.max(width || 1, 1), max);
  const h = Math.min(Math.max(height || 1, 1), max);

  const photoOpts: PhotoOptions = { ...photo, type: kind === "illustration" ? "illustration" : "photo", width: w, height: h };
  // Photos can't be SVG; fall back to JPG if SVG was picked for an illustration.
  const photoFormat = kind === "photo" && photo.format === "svg" ? "jpg" : photo.format;
  const solidOpts: PlaceholderOptions = { ...solid, width: w, height: h };

  const url = isPicture ? loremlyPhotoUrl(base, photoOpts) : loremlyImageUrl(base, solidOpts);
  // Random pictures: add a throwaway param so the preview refreshes on "New picture".
  const previewSrc = isPicture && photo.mode === "random" ? `${loremlyPhotoUrl("", photoOpts)}&_r=${nonce}` : url.replace(base, "");
  const alt = kind === "photo" ? "Placeholder photo" : kind === "illustration" ? "Placeholder illustration" : solidOpts.text.trim() || `${w} × ${h} placeholder`;
  const ext = isPicture ? photoFormat : solid.format;

  const snippet = useMemo(() => {
    if (copyAs === "html") return `<img src="${url}" width="${w}" height="${h}" alt="${alt}">`;
    if (copyAs === "markdown") return `![${alt}](${url})`;
    return url;
  }, [copyAs, url, w, h, alt]);

  // The image may finish loading before hydration, in which case onLoad never fires.
  const imgRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const el = imgRef.current;
    setLoading(!(el?.complete && el.naturalWidth > 0));
  }, [previewSrc]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      toast(copyAs === "url" ? "Image URL copied" : copyAs === "html" ? "HTML copied" : "Markdown copied");
    } catch {
      toast("Copy failed. Select the text manually.");
    }
  };

  const download = async () => {
    try {
      const res = await fetch(previewSrc);
      if (!res.ok) throw new Error();
      const blobUrl = URL.createObjectURL(await res.blob());
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = `loremly-${w}x${h}.${ext}`;
      a.click();
      URL.revokeObjectURL(blobUrl);
      toast(`Downloaded loremly-${w}x${h}.${ext}`);
    } catch {
      window.open(previewSrc, "_blank", "noopener");
    }
  };

  const newPicture = () => (photo.mode === "random" ? setNonce((n) => n + 1) : setPhoto((p) => ({ ...p, seed: randomSeed() })));

  const sizeInput = (label: string, value: number, set: (n: number) => void, id: string) => (
    <div className="min-w-0 flex-1">
      <label htmlFor={id} className="mb-1 block text-xs text-muted">{label}</label>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={1}
        max={max}
        value={value || ""}
        onChange={(e) => set(Number(e.target.value))}
        onBlur={() => set(Math.min(Math.max(value || 1, 1), max))}
        className={`${inputClass} h-11 text-center font-semibold tabular-nums`}
      />
    </div>
  );

  return (
    <section aria-label="Placeholder image generator" className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-[340px_minmax(0,1fr)]">
        {/* ------------------------- settings ------------------------- */}
        <div className="space-y-6 border-b border-border bg-surface-2/60 p-5 sm:p-6 lg:border-r lg:border-b-0">
          <Field label="Image type">
            <Segmented
              label="Image type"
              value={kind}
              options={[
                { id: "photo", label: "Photo" },
                { id: "illustration", label: "Illustration" },
                { id: "solid", label: "Solid color" },
              ]}
              onChange={setKind}
            />
          </Field>

          <Field label="Size" hint={`max ${max.toLocaleString("en-US")} px`}>
            <div className="flex items-end gap-2">
              {sizeInput("Width", width, setWidth, "img-w")}
              <span className="pb-3 text-muted">×</span>
              {sizeInput("Height", height, setHeight, "img-h")}
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {SIZE_PRESETS.map((p) => (
                <Chip
                  key={p.label}
                  active={w === p.w && h === p.h}
                  onClick={() => {
                    setWidth(p.w);
                    setHeight(p.h);
                  }}
                >
                  {p.label}
                </Chip>
              ))}
            </div>
          </Field>

          {isPicture ? (
            <>
              {kind === "photo" ? (
                <Field label="Category">
                  <div className="flex flex-wrap gap-2">
                    {[{ id: "any" as const, label: "Any" }, ...PHOTO_CATEGORIES].map((c) => (
                      <Chip key={c.id} active={photo.category === c.id} onClick={() => setPhoto((p) => ({ ...p, category: c.id }))}>
                        {c.label}
                      </Chip>
                    ))}
                  </div>
                </Field>
              ) : (
                <Field label="Style">
                  <div className="flex flex-wrap gap-2">
                    {[...SCENE_STYLES, { id: "any" as const, label: "Mix" }].map((st) => (
                      <Chip key={st.id} active={photo.style === st.id} onClick={() => setPhoto((p) => ({ ...p, style: st.id }))}>
                        {st.label}
                      </Chip>
                    ))}
                  </div>
                </Field>
              )}

              <Field label="Which picture">
                <Segmented
                  label="Which picture"
                  value={photo.mode}
                  options={[
                    { id: "seed", label: "Same every time", title: "Same picture every time" },
                    { id: "random", label: "Random", title: "New picture on every load" },
                  ]}
                  onChange={(mode) => setPhoto((p) => ({ ...p, mode }))}
                />
                {photo.mode === "seed" && (
                  <div className="flex gap-2">
                    <input
                      aria-label="Seed word"
                      value={photo.seed}
                      maxLength={64}
                      spellCheck={false}
                      onChange={(e) => setPhoto((p) => ({ ...p, seed: cleanSeed(e.target.value) }))}
                      placeholder="any word, e.g. beach"
                      className={`${inputClass} h-11 font-mono text-sm`}
                    />
                    <Button label="Try another picture" iconOnly onClick={newPicture}>
                      <DiceIcon />
                    </Button>
                  </div>
                )}
                <p className="text-xs text-muted">
                  {photo.mode === "seed" ? "The same word always gives the same picture." : "Every page load shows a different picture."}
                </p>
              </Field>

              <Switch checked={photo.grayscale} onChange={(grayscale) => setPhoto((p) => ({ ...p, grayscale }))} label="Black & white" />

              <Field label="Blur" hint={photo.blur ? `${photo.blur} / 10` : "off"}>
                <input
                  type="range"
                  aria-label="Blur"
                  min={0}
                  max={10}
                  value={photo.blur}
                  onChange={(e) => setPhoto((p) => ({ ...p, blur: Number(e.target.value) }))}
                  className="w-full accent-[var(--accent)]"
                />
              </Field>

              <Field label="File type">
                <Segmented
                  label="File type"
                  value={photoFormat}
                  options={[
                    { id: "jpg", label: "JPG" },
                    { id: "webp", label: "WebP" },
                    { id: "png", label: "PNG" },
                    ...(kind === "illustration" ? [{ id: "svg" as const, label: "SVG" }] : []),
                  ]}
                  onChange={(format) => setPhoto((p) => ({ ...p, format }))}
                />
              </Field>
            </>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3">
                {(["bg", "fg"] as const).map((key) => (
                  <Field key={key} label={key === "bg" ? "Background" : "Text color"} htmlFor={`img-${key}`}>
                    <div className="flex h-11 items-center gap-2 rounded-xl border border-border bg-surface px-2">
                      <input
                        id={`img-${key}`}
                        type="color"
                        value={`#${solid[key]}`}
                        onChange={(e) => setSolid((s) => ({ ...s, [key]: cleanHex(e.target.value, s[key]) }))}
                        className="size-7 shrink-0 cursor-pointer rounded border-0 bg-transparent p-0"
                      />
                      <input
                        aria-label={`${key === "bg" ? "Background" : "Text"} hex`}
                        defaultValue={solid[key]}
                        key={solid[key]}
                        maxLength={7}
                        onBlur={(e) => setSolid((s) => ({ ...s, [key]: cleanHex(e.target.value, s[key]) }))}
                        className="w-full min-w-0 bg-transparent font-mono text-sm uppercase outline-none"
                      />
                    </div>
                  </Field>
                ))}
              </div>

              <Field label="Label" htmlFor="img-text" hint="leave empty to show the size">
                <input
                  id="img-text"
                  value={solid.text}
                  maxLength={80}
                  placeholder={`${w} × ${h}`}
                  onChange={(e) => setSolid((s) => ({ ...s, text: e.target.value }))}
                  className={`${inputClass} h-11`}
                />
              </Field>

              <Field label="File type">
                <Segmented
                  label="File type"
                  value={solid.format}
                  options={[
                    { id: "svg", label: "SVG" },
                    { id: "png", label: "PNG" },
                  ]}
                  onChange={(format) => setSolid((s) => ({ ...s, format }))}
                />
              </Field>
            </>
          )}
        </div>

        {/* -------------------------- result -------------------------- */}
        <div className="flex min-w-0 flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
            <p className="text-sm font-medium">
              {w.toLocaleString("en-US")} × {h.toLocaleString("en-US")} px
              <span className="ml-2 font-normal text-muted">{ext.toUpperCase()}</span>
            </p>
            <div className="flex items-center gap-2">
              <Button label="Download" onClick={download} iconOnly>
                <DownloadIcon />
              </Button>
              {isPicture && (
                <Button label="New picture" onClick={newPicture}>
                  <RefreshIcon width={16} height={16} /> <span className="hidden sm:inline">New picture</span>
                </Button>
              )}
            </div>
          </div>

          {/* preview */}
          <div className="relative flex min-h-[360px] flex-1 items-center justify-center bg-[repeating-conic-gradient(var(--surface-2)_0%_25%,var(--surface)_0%_50%)] bg-[length:20px_20px] p-6 lg:min-h-[440px]">
            {loading && <span className="absolute text-sm text-muted">Loading…</span>}
            {/* eslint-disable-next-line @next/next/no-img-element -- user-sized placeholder from our own API */}
            <img
              ref={imgRef}
              key={previewSrc}
              src={previewSrc}
              alt={alt}
              onLoad={() => setLoading(false)}
              onError={() => setLoading(false)}
              className={`max-h-[400px] max-w-full rounded-lg object-contain shadow-sm transition-opacity ${loading ? "opacity-0" : "opacity-100"}`}
              style={{ aspectRatio: `${w} / ${h}` }}
            />
          </div>

          {/* copy box */}
          <div className="space-y-3 border-t border-border p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Segmented
                label="Copy as"
                className="w-max"
                value={copyAs}
                options={[
                  { id: "url", label: "URL" },
                  { id: "html", label: "HTML" },
                  { id: "markdown", label: "Markdown" },
                ]}
                onChange={setCopyAs}
              />
              <Button label="Copy" onClick={copy} variant="primary">
                <CopyIcon width={16} height={16} /> Copy
              </Button>
            </div>
            <code className="block overflow-x-auto rounded-xl border border-border bg-surface-2 px-3 py-2.5 font-mono text-[13px] whitespace-nowrap text-text">
              {snippet}
            </code>
            {isPicture && (
              <p className="text-xs text-muted">
                {kind === "photo"
                  ? "Free-to-use photos, cropped to your exact size. Use them anywhere, no credit needed."
                  : "Original artwork generated by Loremly. Free to use anywhere, no credit needed."}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
