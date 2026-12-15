import type { Metadata } from "next";

import { FeatureGrid } from "@/components/common/Cards";
import { CtaBand } from "@/components/common/CtaBand";
import { PageBanner } from "@/components/common/PageBanner";
import { PageJsonLd } from "@/components/common/PageJsonLd";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { contactPath, routes } from "@/config/routes";
import { partnerContent } from "@/data/content";
import { images } from "@/data/images";
import { seoMetadata } from "@/lib/seo";

export const metadata: Metadata = seoMetadata(routes.partner.path);

export default function PartnerPage() {
  return (
    <>
      <PageJsonLd route={routes.partner} />
      <PageBanner
        cinematic={false}
        image={images.partnerBanner}
        eyebrow="Partnerships"
        title="Partner With Us"
        intro={partnerContent.intro}
      />
      <Section label="Partnership models">
        <SectionHeading eyebrow="Ways to partner" title="How we can work together" />
        <FeatureGrid items={partnerContent.models} className="mt-8" />
      </Section>
      <RelatedLinks path={routes.partner.path} />
      <CtaBand
        title="Interested in partnering?"
        body="Share your company details, location and area of interest and our team will get in touch."
        primary={{ label: "Contact Us", href: contactPath() }}
        secondary={{ label: "View Products", href: routes.products.path }}
      />
    </>
  );
}
