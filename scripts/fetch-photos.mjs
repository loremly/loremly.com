#!/usr/bin/env node
/**
 * Downloads CC0 / public-domain photographs for the placeholder photo API.
 *
 *   node scripts/fetch-photos.mjs <outDir> [perCategory=14]
 *
 * Only CC0 and Public Domain Mark images are fetched, so they can be stored,
 * modified and redistributed without attribution. Photos that likely show
 * people are skipped (CC0 does not cover the rights of people depicted).
 * Each image is resized to max 2400px, re-encoded as JPEG and stripped of
 * metadata. A manifest.json with source + license is written for records.
 *
 * Review the results, delete any you don't want, then copy the folder to
 * data/photos and run: node scripts/fetch-photos.mjs --reindex data/photos
 */
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const UA = "PlaceholderPhotoFetcher/1.0 (bot)";
const API = "https://commons.wikimedia.org/w/api.php";
// CC0 (P275=Q6938433) or copyright status public domain (P6216=Q19652), reviewed "Quality images" only.
// Set PHOTO_WIDE=1 to search beyond "Quality images" (titles must then contain the search word).
const FILTER = process.env.PHOTO_WIDE
  ? "haswbstatement:P275=Q6938433|P6216=Q19652 filetype:bitmap"
  : "haswbstatement:P275=Q6938433|P6216=Q19652 incategory:Quality_images filetype:bitmap";
const PER_QUERY = Number(process.env.PHOTO_PER_QUERY) || 99;

export const CATEGORIES = {
  nature: ["mountain landscape", "lake mountains", "valley landscape"],
  ocean: ["intitle:beach", "intitle:coast sea", "intitle:waves sea", "intitle:lighthouse"],
  city: ["city skyline", "city street night", "bridge city"],
  architecture: ["architecture building", "modern architecture", "historic building facade"],
  food: ["intitle:salad", "intitle:cake", "intitle:bread", "intitle:coffee", "intitle:pizza", "intitle:soup", "intitle:vegetables", "intitle:cheese", "intitle:dessert", "intitle:strawberries", "intitle:apples", "intitle:pasta", "intitle:breakfast", "intitle:tomatoes"],
  animals: ["intitle:dog", "intitle:puppy", "intitle:fox", "intitle:deer", "intitle:squirrel", "intitle:owl", "intitle:kingfisher", "intitle:robin", "intitle:butterfly", "intitle:horse", "intitle:sheep", "intitle:swan", "intitle:duck", "intitle:heron", "intitle:rabbit", "intitle:kitten"],
  flowers: ["flowers", "tulips", "flower macro"],
  forest: ["intitle:forest", "intitle:woods", "forest trees", "autumn forest"],
};

const PEOPLE = /\b(people|person|man|men|woman|women|girl|boy|child|children|kid|portrait|crowd|selfie|model|bride|wedding|face|family|couple|tourists?|hikers?|runner|player|team|audience|festival|parade|protest)\b/i;
const JUNK = /\b(logo|poster|map|diagram|chart|screenshot|sign|text|illustration|drawing|painting|engraving|scan|book|stamp|coin|flag|advert|label)\b/i;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function search(q) {
  const p = new URLSearchParams({
    action: "query",
    format: "json",
    generator: "search",
    gsrnamespace: "6",
    gsrsearch: `${q} ${FILTER}`,
    gsrlimit: "50",
    prop: "imageinfo",
    iiprop: "url|size|mime|extmetadata",
    iiurlwidth: "2400",
    iiextmetadatafilter: "LicenseShortName|Artist|ObjectName|Categories|ImageDescription",
  });
  const res = await fetch(`${API}?${p}`, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`search ${q}: HTTP ${res.status}`);
  const pages = Object.values((await res.json()).query?.pages ?? {});
  return pages
    .sort((a, b) => a.index - b.index)
    .map((pg) => {
      const ii = pg.imageinfo?.[0] ?? {};
      const m = ii.extmetadata ?? {};
      const strip = (v) => (v ?? "").replace(/<[^>]*>/g, "").trim();
      return {
        id: String(pg.pageid),
        title: strip(m.ObjectName?.value) || pg.title,
        license: strip(m.LicenseShortName?.value),
        creator: strip(m.Artist?.value),
        categories: strip(m.Categories?.value),
        description: strip(m.ImageDescription?.value).slice(0, 300),
        width: ii.width,
        height: ii.height,
        mime: ii.mime,
        url: ii.thumburl ?? ii.url,
        landingUrl: ii.descriptionurl,
      };
    });
}

function acceptable(r) {
  if (!/^(cc0|public domain)/i.test(r.license)) return false;
  if (r.mime !== "image/jpeg") return false;
  if (!r.width || !r.height || r.width < 1800 || r.height < 1100) return false;
  const ratio = r.width / r.height;
  if (ratio < 1.25 || ratio > 1.9) return false;
  const text = `${r.title} ${r.categories} ${r.description}`;
  return !PEOPLE.test(text) && !JUNK.test(text);
}

async function download(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(45000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const type = res.headers.get("content-type") ?? "";
  if (!type.startsWith("image/")) throw new Error(`not an image (${type})`);
  return Buffer.from(await res.arrayBuffer());
}

async function fetchAll(outDir, perCategory, only) {
  await mkdir(outDir, { recursive: true });
  const manifest = [];
  const seen = new Set();
  for (const [category, queries] of Object.entries(CATEGORIES)) {
    if (only && !only.includes(category)) continue;
    let count = 0;
    for (const q of queries) {
      if (count >= perCategory) break;
      let results = [];
      try {
        results = await search(q);
      } catch (e) {
        console.warn(`  ! ${e.message}`);
      }
      await sleep(1000); // be polite to the API
      const word = q.startsWith("intitle:") ? q.slice(8).split(" ")[0].toLowerCase() : null;
      let fromQuery = 0;
      for (const r of results.filter(acceptable)) {
        if (count >= perCategory || fromQuery >= PER_QUERY) break;
        if (word && !r.title.toLowerCase().includes(word)) continue;
        if (seen.has(r.id)) continue;
        seen.add(r.id);
        try {
          const raw = await download(r.url);
          const file = `${category}-${String(count + 1).padStart(2, "0")}.jpg`;
          const out = await sharp(raw, { failOn: "error" })
            .rotate()
            .resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true })
            .jpeg({ quality: 80, mozjpeg: true })
            .toBuffer({ resolveWithObject: true });
          if (out.info.width < 1600) continue;
          await writeFile(path.join(outDir, file), out.data);
          manifest.push({
            file,
            category,
            width: out.info.width,
            height: out.info.height,
            license: r.license,
            title: r.title || null,
            creator: r.creator || null,
            source: "wikimedia-commons",
            landingUrl: r.landingUrl ?? null,
            originalUrl: r.url,
            sourceId: r.id,
          });
          count++;
          fromQuery++;
          await sleep(400);
          console.log(`  + ${file}  ${out.info.width}x${out.info.height}  ${r.license}  ${(r.title ?? "").slice(0, 60)}`);
        } catch (e) {
          console.warn(`  ! skip ${r.id}: ${e.message}`);
        }
      }
    }
    console.log(`${category}: ${count}`);
  }
  await writeFile(path.join(outDir, "manifest.json"), JSON.stringify(manifest, null, 2));
  console.log(`\nSaved ${manifest.length} photos to ${outDir}`);
}

/** Rebuild manifest.json after deleting/renaming files: drops missing files, renumbers per category. */
async function reindex(dir) {
  const manifest = JSON.parse(await readFile(path.join(dir, "manifest.json"), "utf8"));
  const files = new Set(await readdir(dir));
  const kept = manifest.filter((m) => files.has(m.file));
  const counters = {};
  const { rename } = await import("node:fs/promises");
  // two-pass rename to avoid collisions
  for (const m of kept) await rename(path.join(dir, m.file), path.join(dir, `tmp-${m.file}`));
  for (const m of kept) {
    counters[m.category] = (counters[m.category] ?? 0) + 1;
    const file = `${m.category}-${String(counters[m.category]).padStart(2, "0")}.jpg`;
    await rename(path.join(dir, `tmp-${m.file}`), path.join(dir, file));
    m.file = file;
  }
  await writeFile(path.join(dir, "manifest.json"), JSON.stringify(kept, null, 2));
  console.log(`Reindexed ${kept.length} photos:`, counters);
}

const [arg1, arg2, arg3] = process.argv.slice(2);
if (arg1 === "--reindex") await reindex(arg2 ?? "data/photos");
else if (arg1) await fetchAll(arg1, Number(arg2) || 14, arg3?.replace(/^--only=/, "").split(","));
else console.log("Usage: node scripts/fetch-photos.mjs <outDir> [perCategory] [--only=food,animals]  |  --reindex <dir>");
