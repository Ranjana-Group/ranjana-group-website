import type { Metadata } from "next";

import { ArrowLink } from "@/components/common/ArrowLink";
import { KeyFigures, NumberedCards } from "@/components/common/Cards";
import { CtaBand } from "@/components/common/CtaBand";
import { PageBanner } from "@/components/common/PageBanner";
import { PageJsonLd } from "@/components/common/PageJsonLd";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Split } from "@/components/common/Split";
import { WhoWeAreGallery } from "@/components/home/WhoWeAreGallery";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { contactPath, routes } from "@/config/routes";
import { aboutContent } from "@/data/content";
import { images } from "@/data/images";
import { seoMetadata } from "@/lib/seo";

export const metadata: Metadata = seoMetadata(routes.about.path);

// Vision/Mission and History are hidden until the business supplies them
// (same as the live site: no placeholder sections).

export default function AboutPage() {
  return (
    <>
      <PageJsonLd route={routes.about} />
      <PageBanner
        image={images.aboutBanner}
        eyebrow="Company"
        title="About Ranjana Group of Industries"
        intro={aboutContent.intro}
      />
      <Section label="Company overview">
        <Split
          start={
            <div>
              <SectionHeading eyebrow={aboutContent.aboutEyebrow} title={aboutContent.aboutTitle} />
              <div className="mt-3 space-y-4">
                {aboutContent.aboutParagraphs.map((p) => (
                  <p key={p} className="lead text-body">
                    {p}
                  </p>
                ))}
              </div>
              <div className="mt-6">
                {aboutContent.capabilities.map((c) => (
                  <div key={c.number} className="flex border-t border-line py-4">
                    <span className="w-16 shrink-0 text-[28px] leading-tight font-bold text-accent-text">
                      {c.number}
                    </span>
                    <div>
                      <h3 className="title-md">{c.title}</h3>
                      <p className="mt-1 text-[15px] text-body">{c.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          }
          end={<WhoWeAreGallery />}
        />
        <div className="mt-12">
          <KeyFigures figures={aboutContent.keyFacts} />
        </div>
      </Section>
      <Section label="Manufacturing expertise">
        <SectionHeading
          eyebrow="Expertise"
          title={aboutContent.expertiseTitle}
          intro={aboutContent.expertiseIntro}
        />
        <div className="mt-8">
          <NumberedCards items={aboutContent.expertise} label="EXPERTISE" />
        </div>
        <div className="mt-6">
          <ArrowLink label="Manufacturing & Infrastructure" href={routes.manufacturing.path} />
        </div>
      </Section>
      <RelatedLinks path={routes.about.path} />
      <CtaBand
        title="Work with Ranjana Group of Industries Private Limited"
        body="Discuss your refined oil product requirements with our team for domestic or export supply."
        primary={{ label: "Contact Us", href: contactPath() }}
        secondary={{ label: "View Products", href: routes.products.path }}
      />
    </>
  );
}
