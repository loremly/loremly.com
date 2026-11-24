#!/usr/bin/env node
/**
 * Builds the private brand / media kit into brand-kit/ (NOT served by the website),
 * and the site's icons: src/app/apple-icon.png, src/app/favicon.ico and the
 * manifest icons in public/.
 *
 *   node scripts/build-brand-kit.mjs
 *
 * - Logo SVGs have the wordmark converted to outlines (paths), so they look right
 *   without the font installed.
 * - PNGs are rendered from the same SVGs.
 * - Files go to brand-kit/files/, zipped as brand-kit/loremly-brand-kit.zip (needs the `zip` command).
 * - Source of truth for colors, fonts and descriptions: brand-kit/brand.json.
 */
import { execFileSync } from "node:child_process";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import satori from "satori";
import sharp from "sharp";

const ROOT = process.cwd();
const KIT = path.join(ROOT, "brand-kit");
const OUT = path.join(KIT, "files");
const ZIP = path.join(KIT, "loremly-brand-kit.zip");
const brand = JSON.parse(await readFile(path.join(KIT, "brand.json"), "utf8"));

const INDIGO = "#4F46E5";
const INK = "#1B1D22";

const font = await readFile(path.join(ROOT, "assets", "fonts", "SourceSans3-700.ttf"));
const fonts = [{ name: "Source Sans 3", data: font, weight: 700, style: "normal" }];

/* ------------------------------- the mark ------------------------------- */

const L_PATH = "M10.5 8.5v15h11";

/** Brand mark at `size` px. Two-color, or one-color with the L knocked out (transparent). */
function mark(size, { bg = INDIGO, fg = "#FFFFFF", knockout = false, id = "m" } = {}) {
  const s = size / 32;
  if (knockout) {
    return `<g transform="scale(${s})"><mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="32" height="32"><rect width="32" height="32" rx="8" fill="#fff"/><path d="${L_PATH}" stroke="#000" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="21.5" cy="11.5" r="2.4" fill="#000"/></mask><rect width="32" height="32" rx="8" fill="${bg}" mask="url(#${id})"/></g>`;
  }
  return `<g transform="scale(${s})"><rect width="32" height="32" rx="8" fill="${bg}"/><path d="${L_PATH}" stroke="${fg}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="21.5" cy="11.5" r="2.4" fill="${fg}"/></g>`;
}

const svgDoc = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>\n`;

/* ------------------------------ the wordmark ------------------------------ */

/** "Loremly" as outlined paths, with its exact bounding box. */
async function wordmark(size, color) {
  const W = Math.ceil(size * 5), H = Math.ceil(size * 1.6);
  const svg = await satori(
    { type: "div", props: { style: { display: "flex", fontFamily: "Source Sans 3", fontWeight: 700, fontSize: size, color, letterSpacing: -size * 0.015, lineHeight: 1, padding: size * 0.2 }, children: brand.name } },
    { width: W, height: H, fonts },
  );
  // Measure the real ink bounds by rasterising and trimming transparent space.
  const { info } = await sharp(Buffer.from(svg)).trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 1 }).toBuffer({ resolveWithObject: true });
  const inner = svg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
  return { inner, x: -info.trimOffsetLeft, y: -info.trimOffsetTop, w: info.width, h: info.height };
}

/** Horizontal logo: mark + wordmark, vertically centred. */
async function logo({ textColor, markOpts, id }) {
  const M = 128;
  const gap = 34;
  const t = await wordmark(104, textColor);
  const width = M + gap + t.w;
  const tx = M + gap - t.x;
  const ty = M / 2 - (t.y + t.h / 2);
  return svgDoc(width, M, `${mark(M, { ...markOpts, id })}<g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)})">${t.inner}</g>`);
}

/* --------------------------------- build --------------------------------- */

await rm(OUT, { recursive: true, force: true });
await rm(ZIP, { force: true });
await mkdir(OUT, { recursive: true });

const files = [];
async function save(name, svg, pngs = []) {
  await writeFile(path.join(OUT, `${name}.svg`), svg);
  files.push(`${name}.svg`);
  for (const { h, suffix } of pngs) {
    const png = await sharp(Buffer.from(svg), { density: 300 }).resize({ height: h }).png().toBuffer();
    await writeFile(path.join(OUT, `${name}${suffix}.png`), png);
    files.push(`${name}${suffix}.png`);
  }
}

const iconPngs = [{ h: 512, suffix: "-512" }, { h: 1024, suffix: "-1024" }];
const logoPngs = [{ h: 128, suffix: "" }, { h: 256, suffix: "@2x" }];

await save("loremly-icon", svgDoc(32, 32, mark(32)), iconPngs);
await save("loremly-icon-black", svgDoc(32, 32, mark(32, { bg: "#000000", knockout: true, id: "ib" })), iconPngs);
await save("loremly-icon-white", svgDoc(32, 32, mark(32, { bg: "#FFFFFF", knockout: true, id: "iw" })), iconPngs);

await save("loremly-logo", await logo({ textColor: INK, markOpts: {}, id: "l1" }), logoPngs);
await save("loremly-logo-on-dark", await logo({ textColor: "#FFFFFF", markOpts: {}, id: "l2" }), logoPngs);
await save("loremly-logo-black", await logo({ textColor: "#000000", markOpts: { bg: "#000000", knockout: true }, id: "l3" }), logoPngs);
await save("loremly-logo-white", await logo({ textColor: "#FFFFFF", markOpts: { bg: "#FFFFFF", knockout: true }, id: "l4" }), logoPngs);

/** Full-bleed square: indigo background with the mark at `scale` of the size, centred. */
const fullBleed = (size, scale) => {
  const m = Math.round(size * scale);
  const o = (size - m) / 2;
  return svgDoc(size, size, `<rect width="${size}" height="${size}" fill="${INDIGO}"/><g transform="translate(${o} ${o})">${mark(m, { bg: INDIGO })}</g>`);
};

// Profile picture (npm via Gravatar, GitHub, X, LinkedIn…): square, no transparency, and the
// "L" stays well inside the circle when a site crops avatars round.
await save("loremly-avatar", fullBleed(1024, 0.8), iconPngs);

/* ---------------------- site icons (served by the website) ---------------------- */

const PUBLIC = path.join(ROOT, "public");
const APP = path.join(ROOT, "src", "app");
await mkdir(PUBLIC, { recursive: true });
/** Render crisply at high density, then scale down to the exact pixel size. */
const png = (svg, size) => sharp(Buffer.from(svg), { density: 300 }).resize(size, size).png().toBuffer();

// Apple touch icon (iOS home screen): full-bleed, no transparency. Next.js links it from app/.
await writeFile(path.join(APP, "apple-icon.png"), await png(fullBleed(180, 0.8), 180));

// favicon.ico (16/32/48) for old browsers and tools that only ask for /favicon.ico. Next.js serves it from app/.
const icoSizes = [16, 32, 48];
const icoPngs = await Promise.all(icoSizes.map((s) => png(svgDoc(s, s, mark(s)), s)));
const header = Buffer.alloc(6 + 16 * icoSizes.length);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(icoSizes.length, 4);
let offset = header.length;
icoSizes.forEach((s, i) => {
  const e = 6 + 16 * i;
  header.writeUInt8(s, e); // width
  header.writeUInt8(s, e + 1); // height
  header.writeUInt16LE(1, e + 4); // colour planes
  header.writeUInt16LE(32, e + 6); // bits per pixel
  header.writeUInt32LE(icoPngs[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += icoPngs[i].length;
});
await writeFile(path.join(APP, "favicon.ico"), Buffer.concat([header, ...icoPngs]));

// Web app manifest icons (Android home screen, install prompts). Listed in src/app/manifest.ts.
await writeFile(path.join(PUBLIC, "icon-192x192.png"), await png(svgDoc(192, 192, mark(192)), 192));
await writeFile(path.join(PUBLIC, "icon-512x512.png"), await png(svgDoc(512, 512, mark(512)), 512));
// Maskable: Android crops it to a circle or squircle, so keep the mark inside the centre 80% "safe zone".
await writeFile(path.join(PUBLIC, "icon-maskable-512x512.png"), await png(fullBleed(512, 0.6), 512));

// Plain-text guide inside the zip.
const guide = `${brand.name} brand kit
${"=".repeat(brand.name.length + 10)}

${brand.tagline}

FILES
- loremly-logo.*         Logo for light backgrounds (preferred)
- loremly-logo-on-dark.* Logo for dark backgrounds
- loremly-logo-black.*   One-color logo, black
- loremly-logo-white.*   One-color logo, white (for dark photos and backgrounds)
- loremly-icon.*         App / social icon (use when space is tight)
- loremly-icon-black.*, loremly-icon-white.*  One-color icons
- loremly-avatar.*       Profile picture for npm (Gravatar), GitHub and social accounts.
                         Square with no transparency; safe when cropped to a circle.
SVG files scale to any size. Other PNGs have transparent backgrounds.

COLORS
${brand.colors.map((c) => `- ${c.name.padEnd(15)} ${c.hex}  rgb(${c.rgb})  ${c.usage}`).join("\n")}

FONTS
${brand.fonts.map((f) => `- ${f.name}: ${f.weights}. ${f.usage}.`).join("\n")}

USAGE
- Keep clear space around the logo equal to the height of the "L" icon's rounded corner (1/4 of the icon).
- Minimum size: icon 16px, full logo 80px wide.
- Don't stretch, rotate, recolor, add effects to, or rearrange the logo.
- Write the name as "Loremly", with a capital L and the rest lowercase.

DESCRIPTIONS
Short:
${brand.descriptions.short}

Medium:
${brand.descriptions.medium}

Long:
${brand.descriptions.long}

Website: https://www.${brand.domain}
`;
await writeFile(path.join(OUT, "README.txt"), guide);
files.push("README.txt");

execFileSync("zip", ["-q", "-X", ZIP, ...files], { cwd: OUT });
console.log(`Brand kit: ${files.length} files in brand-kit/files/ + brand-kit/loremly-brand-kit.zip`);
