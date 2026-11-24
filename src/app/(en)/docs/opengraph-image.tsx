import { OG_SIZE, renderOg } from "@/lib/og";

export const alt = "Loremly API";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OgImage() {
  return renderOg({
    eyebrow: "For developers",
    title: "Free Lorem Ipsum & Image API",
    subtitle: "No API key. CORS-enabled. One GET request.",
    pills: ["/lorem", "/photo", "/image", "JSON", "HTML"],
  });
}
