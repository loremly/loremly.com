import type { Metadata } from "next";
import { NotFoundView } from "@/components/NotFoundView";
import { RootShell } from "@/components/RootShell";

/** 404 for URLs that match no route at all (see `globalNotFound` in next.config.ts). */
export const metadata: Metadata = {
  title: "Page Not Found – Loremly",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <RootShell locale="en">
      <NotFoundView locale="en" />
    </RootShell>
  );
}
