import { Map as MapIcon } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";

import { PageBanner } from "@/components/common/PageBanner";
import { PageJsonLd } from "@/components/common/PageJsonLd";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Split } from "@/components/common/Split";
import { ContactChannels, DirectionsLink } from "@/components/contact/ContactChannels";
import { ContactEnquiry } from "@/components/contact/ContactEnquiry";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { routes } from "@/config/routes";
import { addressOneLine } from "@/config/site";
import { images } from "@/data/images";
import { seoMetadata } from "@/lib/seo";

export const metadata: Metadata = seoMetadata(routes.contact.path);

export default function ContactPage() {
  return (
    <>
      <PageJsonLd route={routes.contact} />
      <PageBanner
        image={images.productionLine}
        eyebrow="Get in touch"
        title="Contact Ranjana Group of Industries"
        intro="Request a quotation or send a bulk purchase enquiry. We welcome buyers from across India."
      />
      <Section scale={0.75} label="Enquiry form and contact details">
        <Split
          startFr={7}
          endFr={4}
          alignStart
          start={
            <div className="card rounded-md p-5 tablet:p-8">
              <Suspense fallback={<EnquiryForm initialType="quote" />}>
                <ContactEnquiry />
              </Suspense>
            </div>
          }
          end={
            <div className="tone-navy rounded-lg bg-primary p-5 text-white tablet:p-8">
              <SectionHeading eyebrow="Contact" title="Talk to our team" />
              <div className="mt-6">
                <ContactChannels />
              </div>
            </div>
          }
        />
      </Section>
      <Section tone="grey" label="Business location">
        <SectionHeading eyebrow="Location" title="Find us" />
        <div className="card mt-6 overflow-hidden rounded-md">
          <div
            role="img"
            aria-label="Map of the Ranjana Group of Industries Private Limited location"
            className="grid aspect-[21/9] place-items-center bg-placeholder"
          >
            <div className="flex flex-col items-center gap-2">
              <MapIcon aria-hidden size={48} className="text-accent/75" />
              <span className="eyebrow text-on-primary-muted uppercase">Map pending</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 p-5 tablet:p-6">
            <div>
              <h3 className="title-md">Business location</h3>
              <p className="text-[15px] text-body">{addressOneLine}</p>
            </div>
            <DirectionsLink />
          </div>
        </div>
      </Section>
      <RelatedLinks path={routes.contact.path} tone="white" />
    </>
  );
}
