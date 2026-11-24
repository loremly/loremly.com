import type { Metadata } from "next";
import { RootShell, rootMetadata, rootViewport } from "@/components/RootShell";

/** Root layout for the English-only pages: blog, API docs, privacy policy and terms. */
export const metadata: Metadata = rootMetadata("en");
export const viewport = rootViewport;

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}
