import type { Metadata } from "next";

import { PageJsonLd } from "@/components/common/PageJsonLd";
import { LegalDocumentView } from "@/components/legal/LegalDocumentView";
import { routes } from "@/config/routes";
import { termsAndConditions } from "@/data/legal";
import { seoMetadata } from "@/lib/seo";

export const metadata: Metadata = seoMetadata(routes.terms.path);

export default function TermsPage() {
  return (
    <>
      <PageJsonLd route={routes.terms} />
      <LegalDocumentView document={termsAndConditions} />
    </>
  );
}
