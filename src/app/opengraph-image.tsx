import { OG_SIZE, renderOg } from "@/lib/og";

export const alt = "Loremly Lorem Ipsum Generator";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OgImage() {
  return renderOg({
    title: "Free Lorem Ipsum Generator",
    subtitle: "Placeholder text, photos and images in seconds.",
    pills: ["Text", "HTML", "Markdown", "Photos", "Free API"],
  });
}
