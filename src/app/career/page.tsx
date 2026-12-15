import type { Metadata } from "next";

import { FeatureGrid } from "@/components/common/Cards";
import { PageBanner } from "@/components/common/PageBanner";
import { PageJsonLd } from "@/components/common/PageJsonLd";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ApplicationDialogProvider, ApplyButton } from "@/components/careers/ApplicationDialog";
import { JobOpenings } from "@/components/careers/JobOpenings";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { routes } from "@/config/routes";
import { careerContent } from "@/data/content";
import { images } from "@/data/images";
import { seoMetadata } from "@/lib/seo";

export const metadata: Metadata = seoMetadata(routes.career.path);

export default function CareerPage() {
  return (
    <ApplicationDialogProvider>
      <PageJsonLd route={routes.career} />
      <PageBanner
        cinematic={false}
        image={images.productionLine}
        eyebrow="Careers at Ranjana"
        title="Build your career with us"
        intro={careerContent.intro}
        actions={
          <>
            <a href="#openings" className="btn btn-primary">
              View Open Positions
            </a>
            <ApplyButton className="btn btn-outline-light">Submit Your Profile</ApplyButton>
          </>
        }
      />
      <Section label="Career areas">
        <SectionHeading
          eyebrow="Opportunities"
          title="Areas you can work in"
          intro="Our teams cover every stage, from processing used oil to delivering finished products to customers."
        />
        <FeatureGrid items={careerContent.areas} className="mt-8 laptop:grid-cols-2!" />
      </Section>
      <Section tone="grey" label="Current openings">
        <JobOpenings />
      </Section>
      <RelatedLinks path={routes.career.path} tone="white" />
      <Section tone="navy" scale={0.8} label="Submit your profile">
        <div className="flex flex-col gap-6 border-l-[3px] border-accent pl-6 laptop:flex-row laptop:items-center laptop:justify-between">
          <div>
            <h2 className="h2 text-white">Don&apos;t see the right role?</h2>
            <p className="lead mt-3 text-on-primary-muted">
              Send us your profile and CV. We will keep it in mind for future opportunities that match your
              experience.
            </p>
          </div>
          <ApplyButton className="btn btn-primary shrink-0">Submit Your Profile</ApplyButton>
        </div>
      </Section>
    </ApplicationDialogProvider>
  );
}
