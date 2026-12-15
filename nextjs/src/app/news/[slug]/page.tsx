import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { PlaceholderNotice } from "@/components/common/Notice";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { NewsGrid, NewsImage, NewsMetaLine } from "@/components/news/NewsCard";
import { newsArticlePath, routes } from "@/config/routes";
import { getArticle, newsArticles } from "@/data/news";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return newsArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return pageMetadata({
    title: article.title,
    description: article.summary,
    path: newsArticlePath(slug),
    // Demo/sample articles must never be indexed by search engines.
    noIndex: article.isDemo,
  });
}

export default async function ArticlePage({ params }: PageProps<"/news/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const others = newsArticles.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <>
      <Section scale={0.75} label="Article">
        <article className="max-w-[760px]">
          <Breadcrumbs
            crumbs={[
              { label: "Home", href: "/" },
              { label: "News & Insights", href: routes.news.path },
              { label: article.title },
            ]}
          />
          <div className="mt-6">
            <NewsMetaLine article={article} />
          </div>
          <h1 className="h1 mt-3 text-ink">{article.title}</h1>
          <p className="lead mt-4 text-body">{article.summary}</p>
          {article.isDemo ? <PlaceholderNotice demo className="mt-4" /> : null}
          <div className="mt-8 overflow-hidden rounded-md">
            <NewsImage article={article} sizes="(min-width: 800px) 760px, 100vw" preload />
          </div>
          <div className="mt-8 space-y-4">
            {article.body.map((p) => (
              <p key={p} className="lead text-body">
                {p}
              </p>
            ))}
          </div>
          <Link href={routes.news.path} className="btn btn-outline mt-6">
            <ArrowLeft aria-hidden size={18} />
            All News &amp; Insights
          </Link>
        </article>
      </Section>
      {others.length > 0 ? (
        <Section tone="grey" label="More articles">
          <SectionHeading eyebrow="Keep Reading" title="More news & insights" />
          <div className="mt-6">
            <NewsGrid items={others} />
          </div>
        </Section>
      ) : null}
    </>
  );
}
