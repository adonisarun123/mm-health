"use client";
import { usePathname } from "next/navigation";
import LASTMOD from "@/lib/lastmod.json";
import { SITE } from "@/lib/site";

/**
 * Gives every page a WebPage node with dateModified, taken from lib/lastmod.json, which
 * scripts/lastmod.mjs moves only when that page's content changes. Shares its @id with the
 * WebPage node ContentPage emits, so search engines read them as one page.
 */
export function PageDates() {
  const path = usePathname();
  const modified = (LASTMOD as Record<string, string>)[path];
  if (!modified) return null;
  const url = path === "/" ? SITE.url : `${SITE.url}${path}`;
  const node = { "@context": "https://schema.org", "@type": "WebPage", "@id": `${url}#webpage`, url, dateModified: modified };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }} />;
}
