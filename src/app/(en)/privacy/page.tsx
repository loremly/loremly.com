import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Loremly handles your data: text is generated in your browser and settings stay on your device.",
  path: "/privacy",
});

// NOTE: plain-language starting point. Have it reviewed before launch, and update it if you add analytics or ads.
export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy Policy" crumbs={[{ href: "/privacy", label: "Privacy" }]} />
      <article className="content-prose mx-auto max-w-3xl px-4 pt-8 sm:px-6">
        <p><em>Last updated: November 2026</em></p>
        <h2>The short version</h2>
        <p>
          Loremly generates text in your browser. There are no accounts, and we do not collect, sell or share personal information through the
          generator.
        </p>
        <h2>Data stored on your device</h2>
        <ul>
          <li><strong>Generator settings</strong> (unit, count, style, format and seed) are saved in your browser&apos;s local storage so they are kept between visits.</li>
          <li><strong>Theme preference</strong> (light or dark) is saved the same way.</li>
        </ul>
        <p>You can clear this data at any time by clearing your browser&apos;s site data. It is never sent to us.</p>
        <h2>API requests</h2>
        <p>
          When you or your software call the API, our hosting provider processes standard request data, such as IP address, user agent and the
          requested URL, to deliver the response, prevent abuse and keep the service secure. Do not put personal data in API parameters.
        </p>
        <h2>Contact</h2>
        <p>Questions? Email <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.</p>
      </article>
    </>
  );
}
