import type { Metadata } from "next";
import { SITE } from "./site";
import LASTMOD from "./lastmod.json";

/**
 * Every page's metadata goes through withSeo(), because Next.js replaces a parent's
 * `openGraph` object wholesale instead of merging it. Without this, a page that set
 * only a canonical inherited the homepage's og:url, and a page that set its own
 * openGraph lost og:site_name, og:locale and og:image.
 */

const SUFFIX = ` | ${SITE.name}`;
/** Longest <title> we ship. Search results truncate at roughly 60 characters. */
export const TITLE_MAX = 60;

export const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Monk Mantra, Healthcare MarTech Studio, Bengaluru",
} as const;

/** Last real content change per route, kept by scripts/lastmod.mjs (pre-commit hook). */
export const lastModified = (path: string): string | undefined => (LASTMOD as Record<string, string>)[path];

export const absoluteUrl = (path: string) => (path === "/" ? SITE.url : `${SITE.url}${path}`);

type Title = string | { absolute: string };

/**
 * Picks the <title>. Uses "Page | Monk Mantra" when that fits in 60 characters,
 * otherwise the page title alone. A page title that is itself over 60 fails the build,
 * so an over-long title can never ship again.
 */
export function fitTitle(title: Title): { title: Title; full: string } {
  const base = typeof title === "string" ? title : title.absolute;
  if (base.length > TITLE_MAX) {
    throw new Error(`Title is ${base.length} characters (max ${TITLE_MAX}): "${base}"`);
  }
  if (typeof title !== "string") return { title, full: base };
  const withSuffix = `${base}${SUFFIX}`;
  return withSuffix.length <= TITLE_MAX ? { title: base, full: withSuffix } : { title: { absolute: base }, full: base };
}

export function withSeo(meta: Metadata): Metadata {
  const canonical = meta.alternates?.canonical;
  if (typeof canonical !== "string") throw new Error(`withSeo: page is missing a string alternates.canonical (${String(meta.title)})`);

  const { title, full } = fitTitle(meta.title as Title);
  const og = (meta.openGraph ?? {}) as Record<string, unknown>;
  const ogTitle = (og.title as string | undefined) ?? full;
  const ogDescription = (og.description as string | undefined) ?? meta.description ?? undefined;
  const modified = lastModified(canonical);

  return {
    ...meta,
    title,
    openGraph: {
      type: "website",
      ...og,
      siteName: SITE.name,
      locale: "en_IN",
      // og:url must always equal the canonical.
      url: canonical,
      title: ogTitle,
      description: ogDescription,
      images: (og.images as never) ?? [OG_IMAGE],
      ...(og.type === "article" && modified ? { modifiedTime: modified } : {}),
    } as Metadata["openGraph"],
    twitter: {
      card: "summary_large_image",
      site: "@mantra_monk",
      title: ogTitle,
      description: ogDescription,
      images: [OG_IMAGE.url],
      ...(meta.twitter ?? {}),
    } as Metadata["twitter"],
  };
}
