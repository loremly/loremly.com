import { ImageResponse } from "next/og";
import { parsePlaceholderParams, placeholderFontSize, placeholderLabel, placeholderSvg } from "@/lib/images";

/**
 * GET /api/v1/image?w=600&h=400&bg=e5e7eb&fg=6b7280&text=Hello&format=svg|png
 * Solid-colour placeholder image with a centred label (defaults to the size).
 */
const HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Cache-Control": "public, max-age=86400, s-maxage=31536000, immutable",
  "X-Content-Type-Options": "nosniff",
};

export function GET(request: Request) {
  const o = parsePlaceholderParams(new URL(request.url).searchParams);

  if (o.format === "svg") {
    return new Response(placeholderSvg(o), {
      headers: {
        ...HEADERS,
        "Content-Type": "image/svg+xml; charset=utf-8",
        // SVG is served from our origin: forbid scripts and external loads.
        "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'",
      },
    });
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: `#${o.bg}`,
          color: `#${o.fg}`,
          fontSize: placeholderFontSize(o),
          fontWeight: 600,
        }}
      >
        {placeholderLabel(o)}
      </div>
    ),
    { width: o.width, height: o.height, headers: HEADERS },
  );
}
