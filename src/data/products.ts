/**
 * Product catalogue. RRBO Light, Medium and Heavy grades are confirmed.
 * Technical specifications, applications, packaging and product documents
 * remain pending verified information from Ranjana Group.
 */
import type { StaticImageData } from "next/image";

import { images } from "./images";

export type DocumentType = { code: "TDS" | "SDS"; label: string };
export const documentTypes: Record<"tds" | "sds", DocumentType> = {
  tds: { code: "TDS", label: "Technical Data Sheet" },
  sds: { code: "SDS", label: "Safety Data Sheet" },
};

export type ProductDocument = { type: DocumentType; url: string | null };
export type SpecRow = {
  property: string;
  unit: string | null;
  method: string | null;
  value: string | null;
};

export type Product = {
  slug: string;
  name: string;
  /** Page heading, when it should say more than the name. */
  heading?: string;
  categorySlug: string;
  shortDescription: string;
  fullDescription: string;
  image: StaticImageData;
  imageAlt: string;
  grades: string[];
  applications: string[];
  packaging: string[];
  specifications: SpecRow[];
  documents: ProductDocument[];
  isDemo: boolean;
  isContentPending: boolean;
};

export type Category = { slug: string; name: string };

export const categories: Category[] = [
  { slug: "base-oil", name: "Re-Refined Base Oil (RRBO)" },
  { slug: "lubricants", name: "Lubricant Oil" },
  { slug: "grease", name: "Grease" },
];

const pendingDocuments = (): ProductDocument[] => [
  { type: documentTypes.tds, url: null },
  { type: documentTypes.sds, url: null },
];

const product = (p: {
  slug: string;
  name: string;
  heading?: string;
  image: { src: StaticImageData; alt: string };
  description: string;
  applications: string[];
  grades?: string[];
}): Product => ({
  slug: p.slug,
  name: p.name,
  heading: p.heading,
  categorySlug: p.slug,
  shortDescription: p.description,
  fullDescription: p.description,
  image: p.image.src,
  imageAlt: p.image.alt,
  grades: p.grades ?? [],
  applications: p.applications,
  packaging: [],
  specifications: [],
  documents: pendingDocuments(),
  isDemo: false,
  isContentPending: false,
});

export const products: Product[] = [
  product({
    slug: "base-oil",
    name: "Re-Refined Base Oil (RRBO)",
    image: images.baseOil,
    description:
      "Ranjana Group of Industries offers Re-Refined Base Oil (RRBO) in Light, Medium and Heavy grades. Located at MIDC Butibori, Nagpur, Maharashtra, the company welcomes business enquiries for product details and bulk supply requirements.",
    grades: ["Light", "Medium", "Heavy"],
    applications: [],
  }),
  product({
    slug: "lubricants",
    name: "Lubricant Oil",
    heading: "Industrial & Automotive Lubricant Oil",
    image: images.lubricants,
    description:
      "Automotive, industrial and specialty lubricant oils, manufactured at MIDC Butibori, Nagpur, from our own Light, Medium and Heavy re-refined base oil.",
    applications: ["Automotive", "Industrial", "Speciality"],
  }),
  product({
    slug: "grease",
    name: "Grease",
    heading: "Industrial & Automotive Grease",
    image: images.grease,
    description:
      "Automotive, industrial and specialty greases, manufactured at MIDC Butibori, Nagpur, from our own Light, Medium and Heavy re-refined base oil.",
    applications: ["Automotive", "Industrial", "Speciality"],
  }),
];

/** Search-result titles and descriptions per product. */
export const productSeo: Record<string, { title: string; description: string }> = {
  "base-oil": {
    title: "RRBO Base Oil – Light, Medium & Heavy Grades | Ranjana Group",
    description:
      "Light, Medium and Heavy grade RRBO from Ranjana Group, Butibori, Nagpur. Contact us for product details and bulk supply enquiries.",
  },
  lubricants: {
    title: "Industrial & Automotive Lubricant Oil | Ranjana Group",
    description:
      "Explore automotive, industrial and specialty lubricant oils from Ranjana Group of Industries in Nagpur. Enquire about B2B and bulk supply.",
  },
  grease: {
    title: "Industrial Grease Manufacturer & Supplier | Ranjana Group",
    description:
      "Automotive, industrial and specialty grease from Ranjana Group of Industries, made at MIDC Butibori, Nagpur. Enquire about B2B and bulk supply.",
  },
};

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const categoryName = (slug: string) =>
  categories.find((c) => c.slug === slug)?.name ?? slug;

/** Category label only when it differs from the product name. */
export const distinctCategoryLabel = (p: Product) => {
  const name = categoryName(p.categorySlug);
  return name.trim().toLowerCase() === p.name.trim().toLowerCase() ? null : name;
};

/** Search rules (catalogue_rules.dart): every term must match; 1–2 letter
 * terms match the start of a word, longer terms match anywhere. */
const words = (text: string) =>
  text
    .toLowerCase()
    .split(/[\s,.;:()/]+/)
    .filter(Boolean);

export function filterProducts(
  list: Product[],
  { category, search }: { category?: string | null; search?: string },
) {
  const terms = words(search ?? "");
  return list.filter((p) => {
    if (category && p.categorySlug !== category) return false;
    if (terms.length === 0) return true;
    const haystack = [
      p.name,
      p.shortDescription,
      p.fullDescription,
      ...p.grades,
      ...p.applications,
    ]
      .join(" ")
      .toLowerCase();
    const hw = words(haystack);
    return terms.every((t) =>
      t.length <= 2 ? hw.some((w) => w.startsWith(t)) : haystack.includes(t),
    );
  });
}

export function relatedProducts(p: Product, limit = 3) {
  const others = products.filter((o) => o.slug !== p.slug);
  return [
    ...others.filter((o) => o.categorySlug === p.categorySlug),
    ...others.filter((o) => o.categorySlug !== p.categorySlug),
  ].slice(0, limit);
}

/** The category filter only appears when a category holds several products. */
export const hasMultiProductCategory = (list: Product[]) => {
  const counts = new Map<string, number>();
  for (const p of list) counts.set(p.categorySlug, (counts.get(p.categorySlug) ?? 0) + 1);
  return [...counts.values()].some((c) => c > 1);
};
