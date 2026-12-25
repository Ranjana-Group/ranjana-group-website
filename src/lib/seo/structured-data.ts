/**
 * JSON-LD builders. Verified company facts only: no offers, prices, ratings,
 * reviews or certifications. Input is our own static data, never user input
 * (JsonLd also escapes "<").
 */
import { seoPage } from "@/config/seo.config";
import { company, SEO_BRAND, SITE_URL, verifiedSocialLinks } from "@/config/site";
import type { Product } from "@/data/products";

import { absoluteUrl } from "./canonical";
import { documentTitle, ogImagePath } from "./metadata";

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;

/** Full company node: home, About and Contact. */
function organization() {
  const telephone = company.businessPhone.replace(/ /g, "");
  return {
    "@type": ["Organization", "LocalBusiness"],
    "@id": ORG_ID,
    name: company.brandName,
    legalName: company.legalEntityName,
    alternateName: [SEO_BRAND, "Ranjana Industries"],
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/icons/Icon-512.png`,
    image: `${SITE_URL}/og-image.jpg`,
    description: seoPage("/").description,
    foundingDate: company.yearEstablished,
    // Published on the About page.
    founder: ["Jaisingh K. Chavhan", "Vijaysingh K. Chavhan", "Vikramsingh Chavhan"].map((name) => ({
      "@type": "Person",
      name,
    })),
    telephone,
    email: company.enquiryEmail,
    taxID: company.gstin,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plot B-95/96, MIDC Butibori, Taluka Hingana",
      addressLocality: "Nagpur",
      addressRegion: "Maharashtra",
      postalCode: "441122",
      addressCountry: "IN",
    },
    hasMap: company.mapsPlaceUrl,
    areaServed: { "@type": "Country", name: "India" },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone,
      email: company.enquiryEmail,
      areaServed: "IN",
    },
    // Official profiles only; appears once site.ts has verified URLs.
    ...(verifiedSocialLinks.length > 0 ? { sameAs: verifiedSocialLinks.map((l) => l.url) } : {}),
  };
}

const organizationRef = () => ({
  "@type": "Organization",
  "@id": ORG_ID,
  name: company.brandName,
  url: `${SITE_URL}/`,
});

const website = () => ({
  "@type": "WebSite",
  "@id": SITE_ID,
  url: `${SITE_URL}/`,
  name: SEO_BRAND,
  alternateName: company.brandName,
  publisher: { "@id": ORG_ID },
  inLanguage: "en-IN",
});

export type Crumb = { name: string; path: string };

const breadcrumb = (id: string, trail: Crumb[]) => ({
  "@type": "BreadcrumbList",
  "@id": id,
  itemListElement: trail.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: absoluteUrl(c.path),
  })),
});

/**
 * Genuine product information without offers or reviews. It describes the
 * page, but Google needs an offer, review or rating for product rich results.
 */
const productNode = (p: Product, pageId: string) => ({
  "@type": "Product",
  "@id": `${absoluteUrl(`/products/${p.slug}`)}#product`,
  name: p.name,
  description: p.shortDescription,
  url: absoluteUrl(`/products/${p.slug}`),
  image: `${SITE_URL}${p.image.src}`,
  category: p.name,
  brand: { "@type": "Brand", name: SEO_BRAND },
  manufacturer: { "@id": ORG_ID },
  mainEntityOfPage: { "@id": pageId },
});

/** The whole JSON-LD graph of one page configured in seo.config.ts. */
export function pageGraph(path: string, { trail = [], product }: { trail?: Crumb[]; product?: Product } = {}) {
  const p = seoPage(path);
  const url = absoluteUrl(path);
  const id = `${url}#webpage`;
  const isHome = path === "/";
  const fullCompany = isHome || p.schema === "AboutPage" || p.schema === "ContactPage";
  const crumbs = isHome ? [] : [{ name: "Home", path: "/" }, ...trail, { name: p.name, path }];
  const productEntity = product ? productNode(product, id) : null;
  return {
    "@context": "https://schema.org",
    "@graph": [
      fullCompany ? organization() : organizationRef(),
      website(),
      {
        "@type": p.schema,
        "@id": id,
        url,
        name: documentTitle(p.title),
        description: p.description,
        inLanguage: "en-IN",
        isPartOf: { "@id": SITE_ID },
        about: { "@id": productEntity ? productEntity["@id"] : ORG_ID },
        primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}${ogImagePath(p.ogImage)}` },
        dateModified: p.lastModified,
        ...(crumbs.length > 0 ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
      },
      ...(crumbs.length > 0 ? [breadcrumb(`${url}#breadcrumb`, crumbs)] : []),
      ...(productEntity ? [productEntity] : []),
    ],
  };
}
