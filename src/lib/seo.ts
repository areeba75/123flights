import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

/** Absolute URL on the canonical origin. `path` starts with "/" ("/" = the homepage, no trailing slash). */
export function absoluteUrl(path: string) {
  return `${siteConfig.url}${path === "/" ? "" : path}`;
}

/**
 * The site share image (src/app/opengraph-image.tsx; keep alt/size in sync with it). A page-level `openGraph`
 * drops the file-based image, so openGraphFor() adds it back unless the page passes its own `images`.
 */
const defaultShareImage = { url: "/opengraph-image", width: 1200, height: 630, alt: "123Flights — flights from the UK to Africa" };

/**
 * Per-page Open Graph. Next.js merges metadata shallowly, so a page's `openGraph` REPLACES the layout's:
 * this keeps the shared fields (type, locale, site name) and sets og:url to the page's canonical path
 * (resolved against metadataBase). Title/description inherit from the page's own metadata unless passed.
 */
export function openGraphFor(path: string, extra: Metadata["openGraph"] = {}): Metadata["openGraph"] {
  return { type: "website", locale: siteConfig.locale, siteName: siteConfig.name, url: path, images: [defaultShareImage], ...extra };
}

/** BreadcrumbList JSON-LD. Pass the same crumbs shown in the visible breadcrumb (see docs/SEO.md). */
export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
