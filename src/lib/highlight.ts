/**
 * Syntax highlighting for the API docs. Uses the highlight.js core build and
 * registers only the languages we show, to keep the bundle small.
 * highlight.js escapes the input, so the returned HTML is safe to render.
 */
import hljs from "highlight.js/lib/core";
import bash from "highlight.js/lib/languages/bash";
import csharp from "highlight.js/lib/languages/csharp";
import go from "highlight.js/lib/languages/go";
import java from "highlight.js/lib/languages/java";
import javascript from "highlight.js/lib/languages/javascript";
import json from "highlight.js/lib/languages/json";
import php from "highlight.js/lib/languages/php";
import python from "highlight.js/lib/languages/python";
import ruby from "highlight.js/lib/languages/ruby";
import xml from "highlight.js/lib/languages/xml";

const LANGS = { bash, csharp, go, java, javascript, json, php, python, ruby, xml };
for (const [name, def] of Object.entries(LANGS)) hljs.registerLanguage(name, def);

/** Our snippet tab ids → highlight.js language names. */
const TAB_LANG: Record<string, keyof typeof LANGS> = {
  curl: "bash",
  html: "xml",
  js: "javascript",
  python: "python",
  php: "php",
  java: "java",
  csharp: "csharp",
  go: "go",
  ruby: "ruby",
  json: "json",
};

export function highlight(code: string, lang: string): string {
  const language = TAB_LANG[lang] ?? (lang in LANGS ? lang : null);
  if (!language) return hljs.highlightAuto(code).value;
  return hljs.highlight(code, { language, ignoreIllegals: true }).value;
}
