import { FORMATS, generateLorem, parseOptions, randomSeed, render, stats } from "@/lib/lorem";

/**
 * Public REST API.
 *   GET /api/v1/lorem?unit=paragraphs&count=3&flavor=latin&format=text&seed=abc
 * Same parameters as the website's share links (see /docs).
 */

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}

export function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const seeded = params.has("seed");
  const options = parseOptions(params, {
    unit: "paragraphs",
    count: 3,
    flavor: "latin",
    length: "medium",
    startWith: true,
    format: "text",
    elements: [],
    seed: seeded ? params.get("seed")! : randomSeed(8),
    customWords: "",
  });

  const result = generateLorem(options);
  const body = render(result, options.format);
  const format = FORMATS.find((f) => f.id === options.format)!;

  const headers: Record<string, string> = {
    ...CORS,
    "X-Lorem-Seed": options.seed,
    "X-Content-Type-Options": "nosniff",
    // Seeded responses are deterministic, so they can be cached hard at the edge.
    "Cache-Control": seeded ? "public, max-age=86400, s-maxage=31536000, immutable" : "no-store",
  };

  // `envelope=1` wraps any format in a JSON object with metadata.
  if (params.get("envelope") === "1") {
    return Response.json(
      { seed: options.seed, options: { ...options, customWords: undefined }, stats: stats(result), output: body },
      { headers },
    );
  }

  headers["Content-Type"] = `${options.format === "json" ? "application/json" : format.mime === "text/html" ? "text/html" : "text/plain"}; charset=utf-8`;
  return new Response(body, { headers });
}
