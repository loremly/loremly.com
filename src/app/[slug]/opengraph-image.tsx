import { getPreset, PRESETS } from "@/lib/presets";
import { OG_SIZE, renderOg } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Loremly generator";

export function generateStaticParams() {
  return PRESETS.map((p) => ({ slug: p.slug }));
}

export default async function OgImage({ params }: { params: Promise<{ slug: string }> }) {
  const preset = getPreset((await params).slug);
  return renderOg({
    eyebrow: "Free generator",
    title: preset?.h1 ?? "Lorem Ipsum Generator",
    subtitle: preset?.tagline,
    pills: ["Copy in one click", "No sign-up", "Free API"],
  });
}
