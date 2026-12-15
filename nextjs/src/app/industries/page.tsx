import { Building } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { FeatureGrid } from "@/components/common/Cards";
import { CtaBand } from "@/components/common/CtaBand";
import { PlaceholderNotice } from "@/components/common/Notice";
import { PageBanner } from "@/components/common/PageBanner";
import { PageJsonLd } from "@/components/common/PageJsonLd";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FramedImage, Split } from "@/components/common/Split";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { contactPath, routes } from "@/config/routes";
import { BUSINESS_DATA_PLACEHOLDER } from "@/config/site";
import { industriesContent as c } from "@/data/content";
import { images } from "@/data/images";
import { seoMetadata } from "@/lib/seo";

export const metadata: Metadata = seoMetadata(routes.industries.path);

export default function IndustriesPage() {
  return (
    <>
      <PageJsonLd route={routes.industries} />
      <PageBanner image={images.lubricants} eyebrow="Markets" title={routes.industries.title} intro={c.intro} />
      <Section label="Industrial sectors">
        <SectionHeading
          eyebrow="Sectors"
          title={c.sectorsTitle}
          intro={c.sectorsIntro}
          trailing={<PlaceholderNotice />}
        />
        <ul className="mt-8 grid grid-cols-1 gap-4 tablet:grid-cols-2 laptop:grid-cols-3">
          {c.sectors.map((s, i) => (
            <li key={i} className="card flex items-center gap-4 rounded-md p-5 tablet:p-6">
              <Building aria-hidden size={24} className="shrink-0 text-accent-text" />
              <div>
                <h3 className="title-md">{s.name ?? `Industry sector ${i + 1}`}</h3>
                <p className={s.name ? "text-[13px] text-muted" : "text-xs text-muted"}>
                  {s.name ? (s.description ?? "") : BUSINESS_DATA_PLACEHOLDER}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="grey" label="Product applications">
        <Split
          start={
            <div>
              <SectionHeading eyebrow="Applications" title={c.applicationsTitle} intro={c.applicationsBody} />
              <Link href={routes.products.path} className="btn btn-primary mt-6">
                Browse Products
              </Link>
            </div>
          }
          end={
            <FramedImage>
              <Image
                src={images.productApplicationsLab.src}
                alt={images.productApplicationsLab.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                placeholder="blur"
                className="object-cover"
              />
            </FramedImage>
          }
        />
      </Section>
      <Section label="Customer segments">
        <SectionHeading eyebrow="Customers" title={c.segmentsTitle} />
        <FeatureGrid items={c.segments} className="mt-8" />
      </Section>
      <RelatedLinks path={routes.industries.path} />
      <CtaBand
        title="Supplying your industry?"
        body="Tell us your application, grade and quantity and we will suggest a suitable product."
        primary={{ label: "Request a Quote", href: contactPath() }}
        secondary={{ label: "View Products", href: routes.products.path }}
      />
    </>
  );
}
