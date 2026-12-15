/**
 * Site-wide configuration and verified company facts.
 * Ported verbatim from lib/core/constants/company_info.dart.
 * RULE: never add unverified information. A value the business has not
 * supplied stays `null`, and the UI hides it (or shows the placeholder).
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://ranjanaindustries.com"
).replace(/\/$/, "");

/** Shown wherever real business information has not yet been supplied. */
export const BUSINESS_DATA_PLACEHOLDER = "PLACEHOLDER — BUSINESS DATA REQUIRED";

/** Label applied to sample catalogue / news content. */
export const DEMO_DATA_LABEL = "DEMO DATA";

/** Short brand used in title suffixes. */
export const SEO_BRAND = "Ranjana Group of Industries";

export const company = {
  brandName: "Ranjana Group of Industries Private Limited",
  tagline: "Refined Products. Responsible Manufacturing.",
  legalEntityName: "Ranjana Group of Industries Private Limited",
  recognition: "(A National Award Winner Industries)",
  yearEstablished: "2020",
  /** Registered office / plant address, split into display lines. */
  addressLines: [
    "Plot B-95/96, MIDC Butibori,",
    "Taluka Hingana, Nagpur,",
    "Maharashtra - 441122",
  ],
  gstin: "27AAKCR0736P1ZT",
  cin: null as string | null,
  businessPhone: "+91 9373307882",
  /** E.164 digits only (no +), for wa.me links. */
  whatsappNumber: "919373307882",
  enquiryEmail: "info@ranjanaindustries.com",
  officeHours: null as string | null,
  mapsQuery:
    "Plot B-95/96, MIDC Butibori, Taluka Hingana, Nagpur, Maharashtra 441122",
  /** Official Google Maps place; used by every "Get Directions" button. */
  mapsPlaceUrl:
    "https://www.google.com/maps/place/Ranjana+Group+of+Industries+Private+Limited/data=!4m2!3m1!1s0x0:0xa931b99f3ae317b4?sa=X&ved=1t:2428&ictx=111",
} as const;

export const addressOneLine = company.addressLines.join(" ");
export const addressMultiline = company.addressLines.join("\n");

export const whatsapp = {
  defaultMessage:
    "Hello Ranjana Group of Industries Private Limited, I visited your website and would like to enquire about your products (RRBO / Lubricants / Grease). Please share further details.",
  tooltip: "Chat with us on WhatsApp",
};

export const whatsappUrl = `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(
  whatsapp.defaultMessage,
)}`;

export const telUrl = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export const mailtoUrl = (
  to: string,
  { subject, body }: { subject?: string; body?: string } = {},
) => {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  // mailto bodies need %20, not "+", for spaces.
  const query = params.toString().replace(/\+/g, "%20");
  return `mailto:${to}${query ? `?${query}` : ""}`;
};

/**
 * Social profiles. While a URL is null the footer shows a placeholder icon
 * that goes nowhere. Add the verified https URL to make it a real link.
 */
export const socialLinks: { platform: string; url: string | null }[] = [
  { platform: "Facebook", url: null },
  { platform: "Instagram", url: null },
  { platform: "LinkedIn", url: null },
  { platform: "YouTube", url: null },
];

export const verifiedSocialLinks = socialLinks.filter(
  (l): l is { platform: string; url: string } =>
    typeof l.url === "string" && l.url.startsWith("https://"),
);
