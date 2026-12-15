import type { Metadata } from "next";

import { PlaceholderNotice } from "@/components/common/Notice";
import { PageBanner } from "@/components/common/PageBanner";
import { PageJsonLd } from "@/components/common/PageJsonLd";
import { Section } from "@/components/common/Section";
import { NewsGrid } from "@/components/news/NewsCard";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { routes } from "@/config/routes";
import { images } from "@/data/images";
import { newsArticles } from "@/data/news";
import { seoMetadata } from "@/lib/seo";

export const metadata: Metadata = seoMetadata(routes.news.path);

export default function NewsPage() {
  return (
    <>
      <PageJsonLd route={routes.news} />
      <PageBanner
        image={images.usedOilDrums}
        eyebrow="Insights"
        title={routes.news.title}
        intro="Company news, product updates and industry insights."
      />
      <Section scale={0.75} label="Articles">
        {newsArticles.length === 0 ? (
          <div className="card rounded-md p-8 text-center">
            <h2 className="h3">No articles yet</h2>
            <p className="mt-2 text-body">News and insights will be published here soon.</p>
          </div>
        ) : (
          <>
            <h2 className="sr-only">Latest articles</h2>
            {newsArticles.some((a) => a.isDemo) ? <PlaceholderNotice demo className="mb-6" /> : null}
            <NewsGrid items={newsArticles} />
          </>
        )}
      </Section>
      <RelatedLinks path={routes.news.path} />
    </>
  );
}
