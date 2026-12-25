import type { Metadata } from "next";

import { seoPage } from "@/config/seo.config";
import { SEO_BRAND } from "@/config/site";

import { robotsFor } from "./robots";

/**
 * Titles that already name the brand are used as is; others get the brand
 * suffix, e.g. "Privacy Policy | Ranjana Group of Industries".
 */
export function documentTitle(title: string) {
  return title.includes("Ranjana Group") ? title : `${title} | ${SEO_BRAND}`;
}

export const ogImagePath = (file: string | null) => (file ? `/og/${file}` : "/og-image.jpg");

/** Title, description, canonical, robots, Open Graph and Twitter card. */
export function pageMetadata({
  title,
  description,
  path,
  noIndex = false,
  ogImage = null,
  ogAlt = SEO_BRAND,
  keywords,
}: {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
  ogImage?: string | null;
  ogAlt?: string;
  keywords?: string[];
}): Metadata {
  const full = documentTitle(title);
  const image = { url: ogImagePath(ogImage), width: 1200, height: 630, alt: ogAlt };
  return {
    title: { absolute: full },
    description,
    ...(keywords?.length ? { keywords } : {}),
    alternates: { canonical: path },
    robots: robotsFor(noIndex),
    openGraph: {
      type: "website",
      siteName: SEO_BRAND,
      locale: "en_IN",
      title: full,
      description,
      url: path,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: full, description, images: [image] },
  };
}

/** Metadata for a page configured in seo.config.ts. */
export function seoMetadata(path: string): Metadata {
  const p = seoPage(path);
  return pageMetadata({
    title: p.title,
    description: p.description,
    path: p.path,
    ogImage: p.ogImage,
    ogAlt: p.ogImage ? `${p.name} | ${SEO_BRAND}` : SEO_BRAND,
    keywords: [p.primaryKeyword, ...p.secondaryKeywords],
  });
}
