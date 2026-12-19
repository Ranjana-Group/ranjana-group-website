import type { MetadataRoute } from "next";

import { seoPages } from "@/config/seo.config";
import { SITE_URL } from "@/config/site";
import { absoluteUrl, ogImagePath } from "@/lib/seo";

export const dynamic = "force-static";

/**
 * Every indexable page, from seo.config.ts. Demo news articles are noindex
 * and excluded. priority / changeFrequency are omitted: Google ignores them.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return seoPages.map((p) => ({
    url: absoluteUrl(p.path),
    lastModified: p.lastModified,
    images: [`${SITE_URL}${ogImagePath(p.ogImage)}`],
  }));
}
