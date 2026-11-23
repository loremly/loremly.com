import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

/** Shared social-share (Open Graph) image design. 1200 × 630. */
export const OG_SIZE = { width: 1200, height: 630 };

const C = {
  bg: "#ffffff",
  ink: "#1b1d22",
  muted: "#4b5161",
  faint: "#8a8f99",
  accent: "#4f46e5",
  soft: "#eef0ff",
  line: "#e4e6eb",
  surface: "#f6f7f9",
};

async function fonts() {
  const dir = path.join(process.cwd(), "assets", "fonts");
  const load = (w: number) => readFile(path.join(dir, `SourceSans3-${w}.ttf`));
  const [r, s, b] = await Promise.all([load(400), load(600), load(700)]);
  return [
    { name: "Source Sans 3", data: r, weight: 400 as const, style: "normal" as const },
    { name: "Source Sans 3", data: s, weight: 600 as const, style: "normal" as const },
    { name: "Source Sans 3", data: b, weight: 700 as const, style: "normal" as const },
  ];
}

export function LogoMark({ size = 56, bg = C.accent, fg = "#ffffff" }: { size?: number; bg?: string; fg?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32">
      <rect width="32" height="32" rx="8" fill={bg} />
      <path d="M10.5 8.5v15h11" stroke={fg} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="21.5" cy="11.5" r="2.4" fill={fg} />
    </svg>
  );
}

/** Mock of the generator card, shown on the right of the image. */
function GeneratorMock() {
  const bar = (w: number, color = C.line) => <div style={{ width: w, height: 14, borderRadius: 7, background: color }} />;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: 380,
        padding: 28,
        borderRadius: 24,
        background: C.bg,
        border: `2px solid ${C.line}`,
        boxShadow: "0 24px 60px -20px rgba(79,70,229,0.35)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 26 }}>
        <div style={{ display: "flex", gap: 6, padding: 5, borderRadius: 12, background: C.surface }}>
          {["Text", "HTML", "MD"].map((t, i) => (
            <div
              key={t}
              style={{
                display: "flex",
                padding: "4px 12px",
                borderRadius: 8,
                fontSize: 18,
                fontWeight: 600,
                color: i === 0 ? C.ink : C.faint,
                background: i === 0 ? C.bg : "transparent",
              }}
            >
              {t}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", padding: "8px 18px", borderRadius: 12, background: C.accent, color: "#fff", fontSize: 18, fontWeight: 600 }}>
          Copy
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {bar(320, C.ink)}
        {bar(300)}
        {bar(318)}
        {bar(210)}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 26 }}>
        {bar(312)}
        {bar(290)}
        {bar(160)}
      </div>
      <div style={{ display: "flex", marginTop: 26, fontSize: 17, color: C.faint }}>219 words · 1,594 characters</div>
    </div>
  );
}

/** Mock of the image generator: a real library photo with a size label. */
async function ImageMock() {
  const sharp = (await import("sharp")).default;
  const file = path.join(process.cwd(), "data", "photos", "nature-01.jpg");
  const photo = await sharp(await readFile(file)).resize(324, 210, { fit: "cover" }).jpeg({ quality: 80 }).toBuffer();
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: 380,
        padding: 28,
        borderRadius: 24,
        background: C.bg,
        border: `2px solid ${C.line}`,
        boxShadow: "0 24px 60px -20px rgba(79,70,229,0.35)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div style={{ display: "flex", fontSize: 20, fontWeight: 600, color: C.ink }}>1200 × 800</div>
        <div style={{ display: "flex", padding: "8px 18px", borderRadius: 12, background: C.accent, color: "#fff", fontSize: 18, fontWeight: 600 }}>
          Copy
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- rendered by satori, not the browser */}
      <img src={`data:image/jpeg;base64,${photo.toString("base64")}`} width={324} height={210} style={{ borderRadius: 14 }} alt="" />
      <div style={{ display: "flex", gap: 8, marginTop: 18 }}>
        {["Photo", "Illustration", "Solid"].map((t, i) => (
          <div
            key={t}
            style={{
              display: "flex",
              padding: "4px 12px",
              borderRadius: 999,
              fontSize: 16,
              fontWeight: 600,
              color: i === 0 ? C.accent : C.faint,
              border: `2px solid ${i === 0 ? C.accent : C.line}`,
            }}
          >
            {t}
          </div>
        ))}
      </div>
    </div>
  );
}

export interface OgContent {
  /** Which mock to show on the right. */
  visual?: "text" | "image";
  /** Small label above the title, e.g. "Free generator". */
  eyebrow?: string;
  title: string;
  subtitle?: string;
  /** Up to ~5 short feature tags. */
  pills?: string[];
}

export async function renderOg({ eyebrow, title, subtitle, pills = [], visual = "text" }: OgContent) {
  const titleSize = title.length > 42 ? 60 : title.length > 28 ? 68 : 78;
  const mock = visual === "image" ? await ImageMock() : <GeneratorMock />;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: C.bg,
          fontFamily: "Source Sans 3",
          position: "relative",
        }}
      >
        {/* soft accent panel on the right */}
        <div style={{ position: "absolute", top: 0, right: 0, width: 470, height: 630, background: C.soft, display: "flex" }} />
        <div style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 8, background: C.accent, display: "flex" }} />

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 700, padding: "64px 0 56px 72px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <LogoMark size={56} />
            <div style={{ display: "flex", fontSize: 40, fontWeight: 700, color: C.ink, letterSpacing: -0.5 }}>Loremly</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            {eyebrow && (
              <div style={{ display: "flex", fontSize: 24, fontWeight: 600, color: C.accent, marginBottom: 14, textTransform: "uppercase", letterSpacing: 2 }}>
                {eyebrow}
              </div>
            )}
            <div style={{ display: "flex", fontSize: titleSize, fontWeight: 700, color: C.ink, lineHeight: 1.05, letterSpacing: -1.5 }}>{title}</div>
            {subtitle && <div style={{ display: "flex", fontSize: 30, color: C.muted, marginTop: 20, lineHeight: 1.3 }}>{subtitle}</div>}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            {pills.map((p) => (
              <div
                key={p}
                style={{ display: "flex", padding: "8px 18px", borderRadius: 999, border: `2px solid ${C.line}`, fontSize: 22, fontWeight: 600, color: C.muted }}
              >
                {p}
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", flex: 1, paddingRight: 40 }}>
          {mock}
          <div style={{ display: "flex", marginTop: 28, fontSize: 24, fontWeight: 600, color: C.accent }}>loremly.com</div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: await fonts() },
  );
}
