import { OG_SIZE, renderOg } from "@/lib/og";

export const alt = "Loremly placeholder image generator";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OgImage() {
  return renderOg({
    eyebrow: "Lorem Ipsum for photos",
    title: "Placeholder Image Generator",
    subtitle: "Real photos, illustrations or color boxes.",
    pills: ["Any size", "Photos", "SVG & PNG", "Free API"],
    visual: "image",
  });
}
