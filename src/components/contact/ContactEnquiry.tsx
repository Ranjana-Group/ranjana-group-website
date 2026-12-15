"use client";

import { useSearchParams } from "next/navigation";

import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { productInterestFromSlug } from "@/lib/enquiry";

/** Contact page form: `?product=<slug>` preselects a product, `?type=general` the request type. */
export function ContactEnquiry() {
  const params = useSearchParams();
  const product = productInterestFromSlug(params.get("product")) ?? undefined;
  const type = params.get("type") === "general" ? "general" : "quote";
  return <EnquiryForm key={`${type}-${product ?? ""}`} initialType={type} initialProduct={product} />;
}
