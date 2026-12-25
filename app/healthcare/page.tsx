import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { CONTENT } from "./content";
import { PageBehaviour } from "./PageBehaviour";

/**
 * One-page overview for doctors, clinics and hospitals: websites and online booking, marketing,
 * the clinic and hospital platform with its feature list, hosting, starting prices and a
 * proposal request. Built from the Dec 2026 healthcare brochure and platform features guide.
 *
 * The page carries its own header, footer and styles (content.ts) so it renders exactly as
 * approved; SiteChrome hides the global header, footer and mobile bar on this route.
 */
export const metadata: Metadata = withSeo({
  title: "Healthcare websites, marketing and clinic software",
  description:
    "Websites with online booking, local search and ads, and a clinic and hospital management platform for doctors, clinics and hospitals. Features and starting prices.",
  alternates: { canonical: "/healthcare" },
});

export default function HealthcarePage() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: CONTENT }} />
      <PageBehaviour />
    </>
  );
}
