/**
 * Single source of truth for the public API docs (parameter tables and code examples).
 */
import { IMAGE_LIMITS, PHOTO_CATEGORIES } from "./images";
import { ELEMENTS, FLAVOR_LIST, FORMATS, LENGTHS, LIMITS, UNITS } from "./lorem";
import { SCENE_STYLES } from "./scenes";

export type ParamType = "select" | "number" | "text" | "boolean" | "color";

export interface ParamDef {
  name: string;
  type: ParamType;
  /** Allowed values for selects. */
  values?: string[];
  /** API default, shown in the table. */
  default: string;
  desc: string;
  min?: number;
  max?: number;
  /** Shown in the table's "Values" column when not a select. */
  hint?: string;
}

export interface EndpointDef {
  id: "lorem" | "photo" | "image";
  path: string;
  title: string;
  summary: string;
  params: ParamDef[];
  /** Ready-made example queries. */
  examples: { label: string; query: string }[];
  /** Notes rendered under the parameter table. */
  notes: string[];
}

const lengths = LENGTHS.map((l) => l.id);

export const ENDPOINTS: EndpointDef[] = [
  {
    id: "lorem",
    path: "/api/v1/lorem",
    title: "Text",
    summary: "Lorem Ipsum and placeholder text as plain text, HTML, Markdown, JSON or JSX.",
    params: [
      { name: "unit", type: "select", values: UNITS.map((u) => u.id), default: "paragraphs", desc: "What to count." },
      {
        name: "count",
        type: "number",
        default: "3",
       
        min: 1,
        max: 10000,
        desc: `How many. Max: ${UNITS.map((u) => `${u.id} ${LIMITS[u.id].max.toLocaleString("en-US")}`).join(", ")}.`,
      },
      { name: "flavor", type: "select", values: FLAVOR_LIST.map((f) => f.id), default: "latin", desc: "Text style. Use custom together with words." },
      { name: "format", type: "select", values: FORMATS.map((f) => f.id), default: "text", desc: "Output format." },
      { name: "length", type: "select", values: lengths, default: "medium", desc: "Sentence and paragraph length." },
      { name: "start", type: "select", values: ["1", "0"], default: "1", desc: "Begin with “Lorem ipsum dolor sit amet…”." },
      { name: "elements", type: "text", default: "", hint: ELEMENTS.map((e) => e.id).join(", "), desc: "Comma-separated HTML elements to include (paragraphs only)." },
      { name: "words", type: "text", default: "", hint: "space or comma separated", desc: "Your own vocabulary (with flavor=custom)." },
      { name: "seed", type: "text", default: "random", hint: "any text, ≤ 64", desc: "Same seed + options = same output." },
      { name: "envelope", type: "select", values: ["", "1"], default: "", desc: "Set to 1 to wrap the response in JSON with seed, options and stats." },
    ],
    examples: [
      { label: "3 paragraphs", query: "" },
      { label: "HTML with headings & lists", query: "count=4&format=html&elements=headings,ul&seed=demo" },
      { label: "Exactly 155 characters", query: "unit=characters&count=155" },
      { label: "Sentences as JSON", query: "unit=sentences&count=5&format=json&seed=demo" },
    ],
    notes: [
      "Values outside a range are clamped, and unknown values fall back to the default.",
      "format=json returns an array of strings, or a block tree when elements is set.",
      "Every response has an X-Lorem-Seed header, so you can reproduce a random result.",
    ],
  },
  {
    id: "photo",
    path: "/api/v1/photo",
    title: "Photos",
    summary: "A real placeholder photo cropped to the exact size, or a generated illustration.",
    params: [
      { name: "w", type: "number", default: "600", min: 1, max: IMAGE_LIMITS.maxPhoto, desc: "Width in pixels." },
      { name: "h", type: "number", default: "same as w", min: 1, max: IMAGE_LIMITS.maxPhoto, desc: "Height in pixels. Leave it out for a square." },
      { name: "type", type: "select", values: ["photo", "illustration"], default: "photo", desc: "Real photo, or generated artwork." },
      { name: "category", type: "select", values: ["any", ...PHOTO_CATEGORIES.map((c) => c.id)], default: "any", desc: "Photo subject (type=photo)." },
      { name: "style", type: "select", values: ["", ...SCENE_STYLES.map((s) => s.id)], default: "mixed", desc: "Illustration style (type=illustration)." },
      { name: "seed", type: "text", default: "random", hint: "a–z, 0–9, - _ (≤ 64)", desc: "Same seed = same picture, every time." },
      { name: "grayscale", type: "boolean", default: "off", desc: "Black and white." },
      { name: "blur", type: "number", default: "0", min: 0, max: 10, desc: "Blur strength, 1–10." },
      { name: "format", type: "select", values: ["jpg", "webp", "png", "svg"], default: "jpg", desc: "File type. SVG is for illustrations only." },
    ],
    examples: [
      { label: "Random photo", query: "w=600&h=400" },
      { label: "Same food photo", query: "w=600&h=400&seed=menu&category=food" },
      { label: "B&W city, blurred, WebP", query: "w=800&h=500&seed=hero&category=city&grayscale=1&blur=2&format=webp" },
      { label: "Illustration", query: "w=800&h=500&seed=hero&type=illustration&style=waves" },
    ],
    notes: [
      "Seeded pictures are cached for a long time. Random requests are never cached.",
      "Browsers cache images by URL, so give identical random URLs on one page a different seed (or add &r=1, &r=2).",
      "Every response has an X-Image-Seed header, so you can reproduce a random picture.",
    ],
  },
  {
    id: "image",
    path: "/api/v1/image",
    title: "Placeholder Images",
    summary: "A solid-color image with a label in the middle (the size, or your text), as SVG or PNG.",
    params: [
      { name: "w", type: "number", default: "600", min: 1, max: IMAGE_LIMITS.maxSvg, desc: `Width in pixels (PNG max ${IMAGE_LIMITS.maxPng.toLocaleString("en-US")}).` },
      { name: "h", type: "number", default: "same as w", min: 1, max: IMAGE_LIMITS.maxSvg, desc: "Height in pixels. Leave it out for a square." },
      { name: "bg", type: "color", default: "e5e7eb", desc: "Background color, hex without #." },
      { name: "fg", type: "color", default: "6b7280", desc: "Text color, hex without #." },
      { name: "text", type: "text", default: "the size", hint: "≤ 80 characters", desc: "Label in the middle of the image." },
      { name: "format", type: "select", values: ["svg", "png"], default: "svg", desc: "File type." },
    ],
    examples: [
      { label: "Grey box", query: "w=600&h=400" },
      { label: "Brand colors + text", query: "w=1200&h=630&bg=4f46e5&fg=ffffff&text=Hello%20world" },
      { label: "PNG square", query: "w=300&format=png" },
    ],
    notes: ["The same URL always returns the same image, so responses are cached for a long time."],
  },
];

export interface Snippet {
  id: string;
  label: string;
  code: string;
}

/**
 * Ready-to-run code for a full request URL in the most widely used languages.
 * Text endpoints print (or parse) the response; image endpoints save the file.
 */
export function snippets(url: string, endpoint: EndpointDef["id"]): Snippet[] {
  if (endpoint === "lorem") return textSnippets(url);
  const format = new URL(url).searchParams.get("format");
  const ext = format ?? (endpoint === "image" ? "svg" : "jpg");
  return imageSnippets(url, `image.${ext}`);
}

function textSnippets(url: string): Snippet[] {
  const json = new URL(url).searchParams.get("format") === "json";
  return [
    { id: "curl", label: "cURL", code: `curl "${url}"` },
    {
      id: "js",
      label: "JavaScript",
      code: json
        ? `const res = await fetch("${url}");\nconst data = await res.json();\nconsole.log(data);`
        : `const res = await fetch("${url}");\nconst text = await res.text();\nconsole.log(text);`,
    },
    {
      id: "python",
      label: "Python",
      code: `import requests\n\nr = requests.get("${url}")\n${json ? "print(r.json())" : "print(r.text)"}`,
    },
    {
      id: "php",
      label: "PHP",
      code: json
        ? `<?php\n$data = json_decode(file_get_contents("${url}"), true);\nprint_r($data);`
        : `<?php\n$text = file_get_contents("${url}");\necho $text;`,
    },
    {
      id: "java",
      label: "Java",
      code: `import java.net.URI;
import java.net.http.*;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("${url}")).build();
String body = client.send(request, HttpResponse.BodyHandlers.ofString()).body();
System.out.println(body);`,
    },
    {
      id: "csharp",
      label: "C#",
      code: `using var http = new HttpClient();
string body = await http.GetStringAsync("${url}");
Console.WriteLine(body);`,
    },
    {
      id: "go",
      label: "Go",
      code: `resp, err := http.Get("${url}")
if err != nil {
    log.Fatal(err)
}
defer resp.Body.Close()

body, _ := io.ReadAll(resp.Body)
fmt.Println(string(body))`,
    },
    {
      id: "ruby",
      label: "Ruby",
      code: json
        ? `require "net/http"\nrequire "json"\n\ndata = JSON.parse(Net::HTTP.get(URI("${url}")))\np data`
        : `require "net/http"\n\nputs Net::HTTP.get(URI("${url}"))`,
    },
  ];
}

function imageSnippets(url: string, file: string): Snippet[] {
  return [
    { id: "html", label: "HTML", code: `<img src="${url}" alt="">` },
    { id: "curl", label: "cURL", code: `curl -o ${file} "${url}"` },
    {
      id: "js",
      label: "JavaScript",
      code: `const res = await fetch("${url}");
const blob = await res.blob();            // the image file
const src = URL.createObjectURL(blob);    // use in <img src>`,
    },
    {
      id: "python",
      label: "Python",
      code: `import requests\n\nr = requests.get("${url}")\nwith open("${file}", "wb") as f:\n    f.write(r.content)`,
    },
    { id: "php", label: "PHP", code: `<?php\nfile_put_contents("${file}", file_get_contents("${url}"));` },
    {
      id: "java",
      label: "Java",
      code: `import java.net.URI;
import java.net.http.*;
import java.nio.file.Path;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("${url}")).build();
client.send(request, HttpResponse.BodyHandlers.ofFile(Path.of("${file}")));`,
    },
    {
      id: "csharp",
      label: "C#",
      code: `using var http = new HttpClient();
byte[] bytes = await http.GetByteArrayAsync("${url}");
await File.WriteAllBytesAsync("${file}", bytes);`,
    },
    {
      id: "go",
      label: "Go",
      code: `resp, err := http.Get("${url}")
if err != nil {
    log.Fatal(err)
}
defer resp.Body.Close()

out, _ := os.Create("${file}")
defer out.Close()
io.Copy(out, resp.Body)`,
    },
    {
      id: "ruby",
      label: "Ruby",
      code: `require "net/http"\n\nFile.binwrite("${file}", Net::HTTP.get(URI("${url}")))`,
    },
  ];
}
