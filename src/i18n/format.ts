/** Fill {name} placeholders: fmt("See all {n}", { n: 16 }) → "See all 16". */
export function fmt(text: string, vars: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (match, key: string) => (key in vars ? String(vars[key]) : match));
}
