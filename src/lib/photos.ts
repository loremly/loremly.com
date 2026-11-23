// Server-only module (uses the file system and sharp); import it only from route handlers.
import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import type { PhotoCategory, PhotoOptions } from "./images";
import { hashSeed } from "./lorem/rng";
import { blurRadius } from "./scenes";

/**
 * Loremly's own photo library: CC0 / public-domain photographs stored in data/photos.
 * manifest.json records each file's category and original source + license (for our records).
 */
export interface PhotoEntry {
  file: string;
  category: PhotoCategory;
  width: number;
  height: number;
}

const DIR = path.join(process.cwd(), "data", "photos");
let cache: Promise<PhotoEntry[]> | null = null;

export function photoLibrary(): Promise<PhotoEntry[]> {
  cache ??= readFile(path.join(DIR, "manifest.json"), "utf8")
    .then((raw) => (JSON.parse(raw) as PhotoEntry[]).map(({ file, category, width, height }) => ({ file, category, width, height })))
    .then((list) => {
      if (!list.length) cache = null; // don't remember an empty library
      return list;
    })
    .catch(() => {
      cache = null; // library missing or unreadable: try again next request
      return [];
    });
  return cache;
}

/** Pick a photo for a seed (deterministic) within a category or the whole library. */
export async function pickPhoto(category: PhotoOptions["category"], seed: string): Promise<PhotoEntry | null> {
  const all = await photoLibrary();
  const pool = category === "any" ? all : all.filter((p) => p.category === category);
  const list = pool.length ? pool : all;
  if (!list.length) return null;
  return list[hashSeed(`${category}|${seed}`) % list.length];
}

/** Crop/resize the photo to the requested size and apply effects. */
export async function renderPhoto(entry: PhotoEntry, o: PhotoOptions): Promise<{ data: Buffer; type: string }> {
  let img = sharp(await readFile(path.join(DIR, entry.file))).resize(o.width, o.height, {
    fit: "cover",
    position: sharp.strategy.attention,
  });
  if (o.grayscale) img = img.grayscale();
  const sigma = blurRadius(o);
  if (sigma > 0) img = img.blur(Math.max(0.3, sigma));
  if (o.format === "webp") return { data: await img.webp({ quality: 80 }).toBuffer(), type: "image/webp" };
  if (o.format === "png") return { data: await img.png({ compressionLevel: 8 }).toBuffer(), type: "image/png" };
  return { data: await img.jpeg({ quality: 82, mozjpeg: true }).toBuffer(), type: "image/jpeg" };
}
