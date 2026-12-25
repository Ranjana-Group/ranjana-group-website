import type { Metadata } from "next";
import Image from "next/image";

import { NumberedCards } from "@/components/common/Cards";
import { CtaBand } from "@/components/common/CtaBand";
import { PageBanner } from "@/components/common/PageBanner";
import { PageJsonLd } from "@/components/common/PageJsonLd";
import { ProcessSteps } from "@/components/common/ProcessSteps";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FramedImage, Split } from "@/components/common/Split";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { contactPath, routes } from "@/config/routes";
import { qualityContent } from "@/data/content";
import { images } from "@/data/images";
import { seoMetadata } from "@/lib/seo";

export const metadata: Metadata = seoMetadata(routes.quality.path);

// The Certifications section renders only once verified certificates exist.

export default function QualityPage() {
  return (
    <>
      <PageJsonLd route={routes.quality} />
      <PageBanner
        image={images.qualityBanner}
        eyebrow="Quality"
        title="Quality Assurance & Laboratory Testing"
        intro={qualityContent.intro}
      />
      <Section label="Quality assurance">
        <Split
          start={
            <SectionHeading eyebrow="Assurance" title={qualityContent.qaTitle} intro={qualityContent.qaBody} />
          }
          end={
            <FramedImage>
              <Image
                src={images.laboratoryHero.src}
                alt={images.laboratoryHero.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                placeholder="blur"
                className="object-cover"
              />
            </FramedImage>
          }
        />
      </Section>
      <Section tone="grey" label="Laboratory testing">
        <SectionHeading eyebrow="Laboratory" title={qualityContent.labTitle} intro={qualityContent.labIntro} />
        <div className="mt-8">
          <NumberedCards items={qualityContent.labStages} />
        </div>
      </Section>
      <Section label="Quality control">
        <SectionHeading eyebrow="Control" title={qualityContent.qcTitle} intro={qualityContent.qcIntro} />
        <div className="mt-8">
          <ProcessSteps steps={qualityContent.qcSteps} />
        </div>
      </Section>
      <RelatedLinks path={routes.quality.path} />
      <CtaBand
        title="Need product documentation?"
        body="Technical and safety data sheets are listed on each product page. Contact us for anything else you need for evaluation."
        primary={{ label: "Browse Products", href: routes.products.path }}
        secondary={{ label: "Contact Us", href: contactPath() }}
      />
    </>
  );
}
