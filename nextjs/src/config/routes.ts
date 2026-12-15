/**
 * Route table with search-facing copy.
 * Ported from lib/app/router/app_routes.dart (titles/descriptions verbatim).
 */

export type AppRoute = {
  path: string;
  /** Navigation label. */
  label: string;
  /** On-page title (banner heading). */
  title: string;
  /** Search result title, when it differs from [title]. */
  seoTitle?: string;
  description: string;
};

const r = <T extends Record<string, AppRoute>>(routes: T) => routes;

export const routes = r({
  home: {
    path: "/",
    label: "Home",
    title: "Refined Products. Responsible Manufacturing.",
    seoTitle:
      "Ranjana Group of Industries | RRBO, Base Oil, Lubricants & Grease",
    description:
      "Re-refined base oil (RRBO), lubricant oil and industrial grease from Ranjana Group of Industries, MIDC Butibori, Nagpur. B2B supply across India.",
  },
  about: {
    path: "/about",
    label: "About Us",
    title: "About Us",
    seoTitle: "About Ranjana Group of Industries | Refined Oil Products",
    description:
      "Learn about Ranjana Group of Industries, its business, vision and expertise in used oil re-refining and refined oil products.",
  },
  products: {
    path: "/products",
    label: "Products",
    title: "Products",
    seoTitle: "Oil Products | RRBO, Lubricant Oil & Grease | Ranjana Group",
    description:
      "Explore Ranjana Group's product range, including re-refined base oil (RRBO), lubricant oil and industrial grease for B2B buyers.",
  },
  manufacturing: {
    path: "/manufacturing",
    label: "Manufacturing",
    title: "Manufacturing & Infrastructure",
    seoTitle: "Oil Refining & Manufacturing Infrastructure | Ranjana Group",
    description:
      "Learn about Ranjana Group of Industries' refining and manufacturing infrastructure at MIDC Butibori, Nagpur.",
  },
  quality: {
    path: "/quality",
    label: "Quality",
    title: "Quality & Certifications",
    seoTitle: "Quality Assurance & Testing | Ranjana Group of Industries",
    description:
      "Read about quality assurance, laboratory testing and quality control practices at Ranjana Group of Industries.",
  },
  sustainability: {
    path: "/sustainability",
    label: "Sustainability",
    title: "Sustainability",
    seoTitle: "Sustainability & Used Oil Re-Refining | Ranjana Group",
    description:
      "Learn how used oil re-refining supports resource recovery, waste reduction and responsible oil management at Ranjana Group.",
  },
  industries: {
    path: "/industries",
    label: "Industries",
    title: "Industries We Serve",
    seoTitle: "Industries We Serve | Ranjana Group of Industries",
    description:
      "Explore industrial sectors and applications served by Ranjana Group's re-refined base oil, lubricant oil and grease products.",
  },
  news: {
    path: "/news",
    label: "News",
    title: "News & Insights",
    seoTitle: "News & Industry Insights | Ranjana Group of Industries",
    description:
      "Read company updates and useful insights about used oil re-refining, base oil, industrial lubricants and grease.",
  },
  contact: {
    path: "/contact",
    label: "Contact",
    title: "Contact Us",
    seoTitle: "Contact Ranjana Group | Bulk Oil Product Enquiries",
    description:
      "Contact Ranjana Group of Industries in MIDC Butibori, Nagpur for RRBO, lubricant oil and grease enquiries, quotations and B2B supply.",
  },
  partner: {
    path: "/partner-with-us",
    label: "Partner With Us",
    title: "Partner With Us",
    seoTitle: "Distributors, Dealers & Used Oil Suppliers | Ranjana Group",
    description:
      "Become a Ranjana Group of Industries Private Limited distributor, dealer or supply partner for base oils, lubricants and grease.",
  },
  career: {
    path: "/career",
    label: "Career",
    title: "Career",
    seoTitle: "Careers at Ranjana Group | Oil Re-Refining Jobs, Nagpur",
    description:
      "Explore career opportunities at Ranjana Group of Industries Private Limited in manufacturing, quality, sales and operations.",
  },
  privacy: {
    path: "/privacy-policy",
    label: "Privacy Policy",
    title: "Privacy Policy",
    description:
      "Privacy policy for the Ranjana Group of Industries Private Limited website, covering how enquiry and contact information is handled.",
  },
  terms: {
    path: "/terms",
    label: "Terms & Conditions",
    title: "Terms & Conditions",
    description:
      "Terms for using the Ranjana Group of Industries Private Limited website, including product information, enquiries and quotations.",
  },
});

export const productPath = (slug: string) => `/products/${slug}`;
export const newsArticlePath = (slug: string) => `/news/${slug}`;
export const careerJobPath = (slug: string) => `/career/${slug}`;
export const contactPath = (product?: string) =>
  product ? `/contact?product=${encodeURIComponent(product)}` : "/contact";
export const productsPath = (params: { category?: string; q?: string } = {}) => {
  const sp = new URLSearchParams();
  if (params.category) sp.set("category", params.category);
  if (params.q) sp.set("q", params.q);
  const s = sp.toString();
  return s ? `/products?${s}` : "/products";
};

/** Navigation structure (ported from nav_items.dart). */
export type NavLink = { label: string; path: string };
export type NavGroup = { label: string; children: NavLink[] };
export type NavEntry = NavLink | NavGroup;

const link = (route: AppRoute): NavLink => ({
  label: route.label,
  path: route.path,
});

export const primaryNav: NavEntry[] = [
  link(routes.home),
  link(routes.products),
  {
    label: "Company",
    children: [
      link(routes.about),
      link(routes.manufacturing),
      link(routes.quality),
      link(routes.sustainability),
    ],
  },
  { label: "Join Us", children: [link(routes.partner), link(routes.career)] },
  link(routes.contact),
];

export const drawerNav: NavLink[] = [
  routes.home,
  routes.products,
  routes.about,
  routes.manufacturing,
  routes.quality,
  routes.sustainability,
  routes.partner,
  routes.career,
  routes.contact,
].map(link);

export const footerCompanyNav: NavLink[] = [
  routes.about,
  routes.manufacturing,
  routes.quality,
  routes.sustainability,
  routes.career,
].map(link);

export const footerExploreNav: NavLink[] = [
  routes.products,
  routes.partner,
  routes.contact,
].map(link);

export const legalNav: NavLink[] = [routes.privacy, routes.terms].map(link);

export const isGroup = (e: NavEntry): e is NavGroup => "children" in e;

export const isLinkActive = (path: string, location: string) =>
  path === "/"
    ? location === "/"
    : location === path || location.startsWith(`${path}/`);
