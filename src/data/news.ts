/**
 * News & Insights (ported from demo_news_articles.dart).
 * All current articles are DEMO DATA: labelled in the UI, `noindex`.
 */
import type { StaticImageData } from "next/image";

import { images } from "./images";

export type NewsArticle = {
  slug: string;
  title: string;
  summary: string;
  body: string[];
  /** ISO date (yyyy-mm-dd). */
  publishedOn: string;
  category: string | null;
  image: StaticImageData | null;
  imageAlt: string | null;
  isDemo: boolean;
};

const demoBody = [
  "This is demonstration content used to preview the article layout. It does not describe a real Ranjana Group of Industries Private Limited event, product or announcement.",
  "Real news and insights — such as company updates, product information and industry perspectives — will be published here once supplied by Ranjana Group of Industries Private Limited.",
  "Each article supports a title, publication date, category, featured image, summary and multiple paragraphs of body text.",
];

const articles: NewsArticle[] = [
  {
    slug: "demo-article-company-update",
    title: "Demo Article: Sample Company Update",
    summary:
      "Sample article showing how company updates will appear in News & Insights. Real content pending.",
    category: "Company News",
    publishedOn: "2026-10-01",
    image: images.refinery.src,
    imageAlt: "Refinery distillation columns against a blue sky",
    isDemo: true,
    body: demoBody,
  },
  {
    slug: "demo-article-industry-insight",
    title: "Demo Article: Sample Industry Insight",
    summary:
      "Sample article showing how industry insights will appear in News & Insights. Real content pending.",
    category: "Insights",
    publishedOn: "2026-08-15",
    image: images.usedOilDrums.src,
    imageAlt: "Stacked used oil drums",
    isDemo: true,
    body: demoBody,
  },
  {
    slug: "demo-article-quality-update",
    title: "Demo Article: Sample Quality Update",
    summary:
      "Sample article showing how quality and laboratory updates will appear in News & Insights. Real content pending.",
    category: "Quality",
    publishedOn: "2026-06-20",
    image: images.laboratory.src,
    imageAlt: "Laboratory technician holding a test tube sample",
    isDemo: true,
    body: demoBody,
  },
];

/** Newest first. */
export const newsArticles = [...articles].sort((a, b) =>
  b.publishedOn.localeCompare(a.publishedOn),
);

export const getArticle = (slug: string) => newsArticles.find((a) => a.slug === slug);

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "1 October 2026" (same as Flutter's DateFormat('d MMMM yyyy')). */
export function formatNewsDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${months[m - 1]} ${y}`;
}
