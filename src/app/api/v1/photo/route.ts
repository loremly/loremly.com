import sharp from "sharp";
import { parsePhotoParams } from "@/lib/images";
import { randomSeed } from "@/lib/lorem";
import { pickPhoto, renderPhoto } from "@/lib/photos";
import { blurRadius, resolveStyle, sceneSvg } from "@/lib/scenes";

export const runtime = "nodejs";

/**
 * GET /api/v1/photo?w=1200&h=800&seed=beach&category=nature&grayscale=1&blur=2&format=webp
 *   Real photo from Loremly's CC0 library, cropped to the exact size.
 * GET /api/v1/photo?type=illustration&style=landscape&w=1200&h=800&seed=beach
 *   Generated artwork (landscape, gradient, soft, waves or shapes).
 * With `seed` the picture is always the same; without it a new one is picked each time.
 */
export async function GET(request: Request) {
  const o = parsePhotoParams(new URL(request.url).searchParams);
  const fixed = o.mode === "seed";
  const seed = fixed ? o.seed : randomSeed(8);

  const headers: Record<string, string> = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Expose-Headers": "X-Image-Seed",
    "X-Content-Type-Options": "nosniff",
    "X-Image-Seed": seed,
    // Seeded pictures never change, so they can be cached for a long time.
    "Cache-Control": fixed ? "public, max-age=86400, s-maxage=31536000, immutable" : "no-store",
  };

  try {
    if (o.type === "photo") {
      const entry = await pickPhoto(o.category, seed);
      if (entry) {
        const { data, type } = await renderPhoto(entry, o);
        return new Response(new Uint8Array(data), { headers: { ...headers, "Content-Type": type } });
      }
      // Library missing: fall back to an illustration rather than failing.
    }

    const svg = sceneSvg({ ...o, seed });
    if (o.format === "svg") {
      return new Response(svg, {
        headers: {
          ...headers,
          "X-Image-Style": resolveStyle({ ...o, seed }),
          "Content-Type": "image/svg+xml; charset=utf-8",
          "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'",
        },
      });
    }

    // Raster formats: draw without SVG filters, then apply effects with sharp (clean edges).
    let img = sharp(Buffer.from(sceneSvg({ ...o, seed, grayscale: false, blur: 0 }))).flatten({ background: "#ffffff" });
    if (o.grayscale) img = img.grayscale();
    const sigma = blurRadius(o);
    if (sigma > 0) img = img.blur(Math.max(0.3, sigma));
    const out =
      o.format === "webp"
        ? await img.webp({ quality: 82 }).toBuffer()
        : o.format === "png"
          ? await img.png({ compressionLevel: 8 }).toBuffer()
          : await img.jpeg({ quality: 84, mozjpeg: true }).toBuffer();
    const type = o.format === "webp" ? "image/webp" : o.format === "png" ? "image/png" : "image/jpeg";
    return new Response(new Uint8Array(out), { headers: { ...headers, "X-Image-Style": resolveStyle({ ...o, seed }), "Content-Type": type } });
  } catch {
    return new Response("Could not render image", { status: 500, headers: { "Access-Control-Allow-Origin": "*" } });
  }
}
