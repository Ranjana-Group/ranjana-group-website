import type { Metadata } from "next";

import { KeyFigures, NumberedCards } from "@/components/common/Cards";
import { CtaBand } from "@/components/common/CtaBand";
import { PlaceholderNotice } from "@/components/common/Notice";
import { PageBanner } from "@/components/common/PageBanner";
import { PageJsonLd } from "@/components/common/PageJsonLd";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { contactPath, routes } from "@/config/routes";
import { sustainabilityContent as c } from "@/data/content";
import { images } from "@/data/images";
import { seoMetadata } from "@/lib/seo";

export const metadata: Metadata = seoMetadata(routes.sustainability.path);

export default function SustainabilityPage() {
  const hasImpact = c.impactFigures.some((f) => f.value != null);
  return (
    <>
      <PageJsonLd route={routes.sustainability} />
      <PageBanner
        image={images.sustainability}
        eyebrow="Responsibility"
        title="Used Oil Re-Refining & Sustainability"
        intro={c.intro}
      />
      <Section label="Used oil re-refining">
        <SectionHeading eyebrow="Sustainability & Value-Focused" title={c.introTitle} intro={c.introBody} />
      </Section>
      <Section tone="grey" label="Sustainability focus">
        <SectionHeading eyebrow="Focus Areas" title={c.pillarsTitle} />
        <div className="mt-8">
          <NumberedCards items={c.pillars} label="FOCUS" columns="tablet:grid-cols-2 laptop:grid-cols-4" />
        </div>
      </Section>
      {hasImpact ? (
        <Section tone="navy" label="Impact figures">
          <SectionHeading eyebrow="Impact" title={c.impactTitle} intro={c.impactIntro} />
          <div className="mt-8">
            <KeyFigures figures={c.impactFigures} />
          </div>
        </Section>
      ) : null}
      <Section label="Environmental and regulatory compliance">
        <SectionHeading
          eyebrow="Compliance"
          title={c.complianceTitle}
          intro={c.complianceBody}
          trailing={<PlaceholderNotice />}
        />
      </Section>
      <RelatedLinks path={routes.sustainability.path} />
      <CtaBand
        title="Partner with a Trusted Re-Refiner"
        body="Connect with us for reliable pan-India supply of Re-Refined Base Oils (RRBO), industrial and automotive lubricants, and greases."
        primary={{ label: "Contact Us", href: contactPath() }}
        secondary={{ label: "View Products", href: routes.products.path }}
      />
    </>
  );
}
