import type { MetadataRoute } from "next";

import { seoPages } from "@/config/seo.config";
import { SITE_URL } from "@/config/site";
import { absoluteUrl, ogImagePath } from "@/lib/seo";

export const dynamic = "force-static";

/**
 * Every indexable page, from seo.config.ts. Demo news articles are noindex
 * and excluded. Google ignores changeFrequency and priority; other search
 * engines may use them.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return seoPages.map((p) => ({
    url: absoluteUrl(p.path),
    lastModified: p.lastModified,
    changeFrequency: p.path === "/" || p.path === "/news" ? "weekly" : p.ogImage ? "monthly" : "yearly",
    priority: p.path === "/" ? 1 : p.path.startsWith("/products") ? 0.9 : p.ogImage ? 0.7 : 0.3,
    images: [`${SITE_URL}${ogImagePath(p.ogImage)}`],
  }));
}
