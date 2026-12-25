/**
 * SEO configuration for every indexable page: the single place for keyword
 * targets, page schema, share image, last content change and contextual
 * links. Titles and descriptions come from routes.ts and productSeo.
 *
 * Keywords guide the page copy and are also output as a keywords meta tag
 * (Google ignores it; some other tools read it). One primary keyword per page avoids cannibalization.
 * Reasoning and research: SEO_STRATEGY.md, SEO_PAGE_MAPPING.md.
 */
import { productSeo } from "@/data/products";

import { productPath, routes } from "./routes";

export type PageSchemaType = "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "ItemPage";

export type SeoPage = {
  path: string;
  title: string;
  description: string;
  /** Short name: breadcrumb and share image. */
  name: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  intent: "commercial" | "informational" | "navigational";
  schema: PageSchemaType;
  /** File served under /og; null = the default /og-image.jpg. */
  ogImage: string | null;
  /** Photo behind the share image, inside public/images. */
  ogPhoto?: string;
  /** Date the page content last changed (ISO). Update it with the content. */
  lastModified: string;
  /** Contextual links shown near the end of the page. */
  related: string[];
};

type Extra = Pick<SeoPage, "primaryKeyword" | "secondaryKeywords" | "intent" | "schema" | "ogPhoto" | "lastModified" | "related">;

const page = (key: keyof typeof routes, extra: Extra): SeoPage => {
  const r: { path: string; title: string; seoTitle?: string; description: string } = routes[key];
  return {
    path: r.path,
    title: r.seoTitle ?? r.title,
    description: r.description,
    name: r.title,
    ogImage: extra.ogPhoto ? `${r.path.slice(1)}.jpg` : null,
    ...extra,
  };
};

const product = (slug: string, name: string, extra: Extra): SeoPage => ({
  path: productPath(slug),
  title: productSeo[slug].title,
  description: productSeo[slug].description,
  name,
  ogImage: `product-${slug}.jpg`,
  ...extra,
});

const BASE_OIL = productPath("base-oil");
const LUBRICANTS = productPath("lubricants");
const GREASE = productPath("grease");
const UPDATED = "2026-12-15";
/** Product page sections and applications updated (commits 12e567f, 5d8b679). */
const PRODUCTS_UPDATED = "2026-12-20";
/** Copy made consistent with the product applications; Nagpur mentions. */
const COPY_UPDATED = "2026-12-25";

export const seoPages: SeoPage[] = [
  page("home", {
    primaryKeyword: "Ranjana Group of Industries",
    secondaryKeywords: ["RRBO, lubricant and grease manufacturer India", "base oil manufacturer Nagpur"],
    intent: "navigational",
    schema: "WebPage",
    lastModified: COPY_UPDATED,
    related: [],
  }),
  page("about", {
    primaryKeyword: "about Ranjana Group of Industries",
    secondaryKeywords: ["used oil re-refining company", "refined oil products company Nagpur"],
    intent: "informational",
    schema: "AboutPage",
    ogPhoto: "about/about-banner.webp",
    lastModified: UPDATED,
    related: [routes.sustainability.path, routes.quality.path, routes.partner.path],
  }),
  page("products", {
    primaryKeyword: "refined oil products",
    secondaryKeywords: ["RRBO, lubricant oil and grease supplier", "bulk oil products B2B"],
    intent: "commercial",
    schema: "CollectionPage",
    ogPhoto: "sample/storage-tanks.webp",
    lastModified: COPY_UPDATED,
    related: [routes.manufacturing.path, routes.quality.path, routes.contact.path],
  }),
  product("base-oil", "Re-Refined Base Oil (RRBO)", {
    primaryKeyword: "RRBO base oil",
    secondaryKeywords: ["re-refined base oil manufacturer", "RRBO supplier India", "Light, Medium and Heavy grade RRBO"],
    intent: "commercial",
    schema: "ItemPage",
    ogPhoto: "products/base-oil.webp",
    lastModified: PRODUCTS_UPDATED,
    related: [routes.sustainability.path, routes.manufacturing.path, routes.quality.path],
  }),
  product("lubricants", "Lubricant Oil", {
    primaryKeyword: "industrial lubricant oil manufacturer",
    secondaryKeywords: ["automotive lubricant oil", "lubricant oil supplier India", "specialty lubricants"],
    intent: "commercial",
    schema: "ItemPage",
    ogPhoto: "products/lubricant-oil.webp",
    lastModified: COPY_UPDATED,
    related: [routes.quality.path, routes.manufacturing.path, routes.partner.path],
  }),
  product("grease", "Grease", {
    primaryKeyword: "industrial grease manufacturer",
    secondaryKeywords: ["industrial grease supplier India", "automotive grease", "specialty grease"],
    intent: "commercial",
    schema: "ItemPage",
    ogPhoto: "products/grease.webp",
    lastModified: COPY_UPDATED,
    related: [routes.quality.path, routes.manufacturing.path, routes.partner.path],
  }),
  page("manufacturing", {
    primaryKeyword: "used oil re-refining plant Nagpur",
    secondaryKeywords: ["used oil re-refining process", "dehydration, filtration and distillation of used oil"],
    intent: "informational",
    schema: "WebPage",
    ogPhoto: "hero-plant.webp",
    lastModified: UPDATED,
    related: [BASE_OIL, routes.sustainability.path, routes.quality.path],
  }),
  page("quality", {
    primaryKeyword: "lubricant and base oil quality testing",
    secondaryKeywords: ["in-house oil testing laboratory", "lubricant quality control process"],
    intent: "informational",
    schema: "WebPage",
    ogPhoto: "about/quality-banner.webp",
    lastModified: COPY_UPDATED,
    related: [BASE_OIL, LUBRICANTS, GREASE, routes.manufacturing.path],
  }),
  page("sustainability", {
    primaryKeyword: "used oil recycling",
    secondaryKeywords: ["circular economy lubricants", "used oil EPR and CPCB compliance"],
    intent: "informational",
    schema: "WebPage",
    ogPhoto: "about/sustainability-banner-lab-dec26.webp",
    lastModified: COPY_UPDATED,
    related: [BASE_OIL, routes.manufacturing.path, routes.partner.path],
  }),
  page("industries", {
    primaryKeyword: "industrial lubricant applications",
    secondaryKeywords: ["industries using base oil, lubricants and grease"],
    intent: "commercial",
    schema: "WebPage",
    ogPhoto: "about/product-applications-lab.webp",
    lastModified: UPDATED,
    related: [BASE_OIL, LUBRICANTS, GREASE],
  }),
  page("news", {
    primaryKeyword: "used oil re-refining news",
    secondaryKeywords: ["base oil and lubricant industry insights"],
    intent: "informational",
    schema: "CollectionPage",
    ogPhoto: "sample/used-drums-xwide.webp",
    lastModified: UPDATED,
    related: [routes.about.path, routes.sustainability.path],
  }),
  page("contact", {
    primaryKeyword: "contact Ranjana Group",
    secondaryKeywords: ["bulk base oil enquiry", "lubricant and grease quotation Nagpur"],
    intent: "navigational",
    schema: "ContactPage",
    ogPhoto: "sample/production-line.webp",
    lastModified: UPDATED,
    related: [BASE_OIL, LUBRICANTS, GREASE, routes.partner.path],
  }),
  page("partner", {
    primaryKeyword: "lubricant distributorship",
    secondaryKeywords: ["lubricant dealer opportunity", "sell used oil to a re-refiner", "bulk lubricant supply contract"],
    intent: "commercial",
    schema: "WebPage",
    ogPhoto: "about/infra-dispatch-dec26b.webp",
    lastModified: COPY_UPDATED,
    related: [routes.sustainability.path, routes.manufacturing.path, routes.about.path],
  }),
  page("career", {
    primaryKeyword: "Ranjana Group careers",
    secondaryKeywords: ["oil refinery jobs Nagpur", "MIDC Butibori jobs"],
    intent: "navigational",
    schema: "WebPage",
    ogPhoto: "about/infra-refinery-dec26.webp",
    lastModified: COPY_UPDATED,
    related: [routes.about.path, routes.manufacturing.path, routes.quality.path],
  }),
  page("privacy", {
    primaryKeyword: "Ranjana Group privacy policy",
    secondaryKeywords: [],
    intent: "navigational",
    schema: "WebPage",
    lastModified: "2026-12-08",
    related: [],
  }),
  page("terms", {
    primaryKeyword: "Ranjana Group terms and conditions",
    secondaryKeywords: [],
    intent: "navigational",
    schema: "WebPage",
    lastModified: "2026-12-08",
    related: [],
  }),
];

export const seoPage = (path: string): SeoPage => {
  const found = seoPages.find((p) => p.path === path);
  if (!found) throw new Error(`No SEO configuration for ${path} (src/config/seo.config.ts)`);
  return found;
};

/** Descriptive anchor text and one sentence per contextual link target. */
export const linkBlurbs: Record<string, { label: string; blurb: string }> = {
  [BASE_OIL]: { label: "Re-refined base oil (RRBO)", blurb: "Available in Light, Medium and Heavy grades." },
  [LUBRICANTS]: { label: "Lubricant oil", blurb: "Automotive, industrial and specialty lubricants." },
  [GREASE]: { label: "Industrial grease", blurb: "Automotive, industrial and specialty greases." },
  [routes.about.path]: { label: "About the company", blurb: "Who established Ranjana Group in 2020 and what we do." },
  [routes.manufacturing.path]: { label: "How we process used oil", blurb: "The stages, equipment and storage at our Butibori plant." },
  [routes.quality.path]: { label: "Quality testing", blurb: "How each batch is sampled, tested and released." },
  [routes.sustainability.path]: { label: "Used oil recycling", blurb: "How re-refining returns used oil to productive use." },
  [routes.partner.path]: { label: "Partner with us", blurb: "For distributors, used oil suppliers and bulk buyers." },
  [routes.contact.path]: { label: "Contact our team", blurb: "Request a quotation or send an enquiry." },
};
