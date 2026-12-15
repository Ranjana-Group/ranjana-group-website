/**
 * Enquiry domain (ported from enquiry_request.dart, enquiry_validators.dart
 * and enquiry_email_sender.dart). Validation messages are verbatim.
 */
import { company, mailtoUrl } from "@/config/site";

export type RequestType = "general" | "quote";
export const requestTypeLabel: Record<RequestType, string> = {
  general: "General Enquiry",
  quote: "Request a Quote",
};

export const productInterests = [
  { value: "rrbo", label: "Re-Refined Base Oil (RRBO)", slug: "base-oil" },
  { value: "lubricants", label: "Lubricants", slug: "lubricants" },
  { value: "grease", label: "Grease", slug: "grease" },
  { value: "other", label: "Other", slug: null },
] as const;
export type ProductInterest = (typeof productInterests)[number]["value"];

export const productInterestFromSlug = (slug: string | null | undefined) =>
  productInterests.find((p) => p.slug != null && p.slug === slug)?.value;

export const productInterestLabel = (v: ProductInterest) =>
  productInterests.find((p) => p.value === v)!.label;

export const quantityUnits = ["MT", "KG", "Litres"] as const;
export type QuantityUnit = (typeof quantityUnits)[number];

export type EnquiryRequest = {
  type: RequestType;
  fullName: string;
  companyName?: string;
  email: string;
  mobile: string;
  product: ProductInterest;
  message?: string;
  quantity?: string;
  unit?: QuantityUnit;
  deliveryLocation?: string;
};

// ---- Validators -----------------------------------------------------------

const emailPattern =
  /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;

export const validators = {
  required: (value: string | undefined, field: string) =>
    !value || value.trim() === "" ? `Please enter ${field}.` : null,

  email(value: string | undefined) {
    const req = validators.required(value, "your business email");
    if (req) return req;
    const v = value!.trim();
    if (v.length > 254 || !emailPattern.test(v)) {
      return "Please enter a valid email address, e.g. name@company.com.";
    }
    return null;
  },

  contactNumber(value: string | undefined) {
    const req = validators.required(value, "a contact number");
    if (req) return req;
    const v = value!.trim();
    if (!/^\+?[\d\s\-()]+$/.test(v)) {
      return "Use digits only, optionally starting with + and the country code (e.g. +91 98765 43210).";
    }
    const digits = v.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) {
      return "Please enter a valid phone number (7–15 digits).";
    }
    return null;
  },

  quantity(value: string | undefined) {
    const req = validators.required(value, "the required quantity");
    if (req) return req;
    const n = parseQuantity(value!);
    if (n === null) return "Please enter a number, e.g. 500 or 12.5.";
    if (n <= 0) return "Quantity must be greater than zero.";
    if (n > 1e9) return "Please check the quantity.";
    return null;
  },

  maxLength: (value: string | undefined, max: number, field: string) =>
    value && value.length > max ? `${field} must be at most ${max} characters.` : null,
};

export function parseQuantity(value: string): number | null {
  const s = value.trim().replace(/,/g, "");
  if (!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(s)) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

// ---- Email payloads -------------------------------------------------------

const NOT_PROVIDED = "Not provided";
const orNotProvided = (v?: string) => (v?.trim() ? v.trim() : NOT_PROVIDED);

/** EmailJS template parameters (names match the live templates). */
export function enquiryTemplateParams(r: EnquiryRequest): Record<string, string> {
  return {
    from_name: r.fullName.trim(),
    company_name: orNotProvided(r.companyName),
    from_email: r.email.trim(),
    mobile_number: r.mobile.trim(),
    product_name: productInterestLabel(r.product),
    message: orNotProvided(r.message),
    ...(r.type === "quote"
      ? {
          quantity: orNotProvided(r.quantity),
          unit: orNotProvided(r.unit),
          delivery_location: orNotProvided(r.deliveryLocation),
        }
      : {}),
  };
}

export const enquirySubject = (r: EnquiryRequest) =>
  `${requestTypeLabel[r.type]} – ${productInterestLabel(r.product)} – ${r.fullName}`;

export function enquiryEmailBody(r: EnquiryRequest) {
  const rows: [string, string | undefined][] = [
    ["Request type", requestTypeLabel[r.type]],
    ["Full name", r.fullName],
    ["Company", r.companyName],
    ["Email", r.email],
    ["Mobile", r.mobile],
    ["Product of interest", productInterestLabel(r.product)],
    ...(r.type === "quote"
      ? ([
          ["Required quantity", `${r.quantity ?? ""} ${r.unit ?? ""}`.trim()],
          ["Delivery location", r.deliveryLocation],
        ] as [string, string | undefined][])
      : []),
  ];
  const lines = rows
    .filter(([, v]) => v && v.trim())
    .map(([label, v]) => `${label}: ${v!.trim()}`);
  const note = r.message?.trim();
  return [
    "Hello Ranjana Group of Industries Private Limited,",
    "",
    ...lines,
    ...(note ? ["", "Message / requirements:", note] : []),
    "",
    "Sent from the Ranjana Group of Industries Private Limited website enquiry form.",
  ].join("\n");
}

export const enquiryMailto = (r: EnquiryRequest) =>
  mailtoUrl(company.enquiryEmail, {
    subject: enquirySubject(r),
    body: enquiryEmailBody(r),
  });
