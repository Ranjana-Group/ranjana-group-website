import type { Metadata } from "next";

import { PageJsonLd } from "@/components/common/PageJsonLd";
import { LegalDocumentView } from "@/components/legal/LegalDocumentView";
import { routes } from "@/config/routes";
import { privacyPolicy } from "@/data/legal";
import { seoMetadata } from "@/lib/seo";

export const metadata: Metadata = seoMetadata(routes.privacy.path);

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageJsonLd route={routes.privacy} />
      <LegalDocumentView document={privacyPolicy} />
    </>
  );
}
