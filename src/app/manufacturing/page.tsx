import { MapPin } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

import { KeyFigures, NumberedCards } from "@/components/common/Cards";
import { CopyButton } from "@/components/common/CopyButton";
import { CtaBand } from "@/components/common/CtaBand";
import { PageBanner } from "@/components/common/PageBanner";
import { PageJsonLd } from "@/components/common/PageJsonLd";
import { ProcessSteps } from "@/components/common/ProcessSteps";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FramedImage, Split } from "@/components/common/Split";
import { Infrastructure } from "@/components/manufacturing/Infrastructure";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { contactPath, routes } from "@/config/routes";
import { addressOneLine } from "@/config/site";
import { manufacturingContent as c } from "@/data/content";
import { images, type SiteImage } from "@/data/images";
import { seoMetadata } from "@/lib/seo";

export const metadata: Metadata = seoMetadata(routes.manufacturing.path);

function Photo({ image }: { image: SiteImage }) {
  return (
    <FramedImage>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(min-width: 1024px) 40vw, 100vw"
        placeholder="blur"
        className="object-cover"
      />
    </FramedImage>
  );
}

export default function ManufacturingPage() {
  return (
    <>
      <PageJsonLd route={routes.manufacturing} />
      <PageBanner
        image={images.plantHero}
        eyebrow="Operations"
        title="Used Oil Re-Refining Plant in MIDC Butibori, Nagpur"
        intro={c.bannerIntro}
      />
      <Section label="Refinery overview">
        <Split
          start={<SectionHeading eyebrow="Refinery" title={c.overviewTitle} intro={c.overviewBody} />}
          end={<Photo image={images.refineryPlantInterior} />}
        />
        <div className="mt-12">
          <KeyFigures figures={c.overviewFigures} />
        </div>
        <div className="mt-4 flex items-center gap-3 rounded-md border-[0.5px] border-[var(--card-border)] bg-white px-4 py-3">
          <MapPin aria-hidden size={22} className="shrink-0 text-accent-text" />
          <p className="flex-1 text-[15px] text-body">
            <strong className="font-bold text-primary">Plant address: </strong>
            {addressOneLine}
          </p>
          <CopyButton text={addressOneLine} label="address" className="text-primary" />
        </div>
      </Section>
      <Section tone="grey" label="Processing capabilities">
        <SectionHeading eyebrow="Process" title={c.processTitle} intro={c.processIntro} />
        <div className="mt-8">
          <ProcessSteps steps={c.processSteps} />
        </div>
      </Section>
      <Section label="Machinery">
        <SectionHeading eyebrow="Equipment" title={c.machineryTitle} intro={c.machineryIntro} />
        <div className="mt-8">
          <NumberedCards items={c.machineryGroups} label="EQUIPMENT" />
        </div>
      </Section>
      <Section tone="navy" label="Production infrastructure">
        <Infrastructure />
      </Section>
      <Section label="Storage facilities">
        <Split
          start={<SectionHeading eyebrow="Storage" title={c.storageTitle} intro={c.storageBody} />}
          end={<Photo image={images.refineryTankFarm} />}
        />
        <div className="mt-12">
          <KeyFigures figures={c.storageFigures} />
        </div>
      </Section>
      <RelatedLinks path={routes.manufacturing.path} />
      <CtaBand
        title="Need reliable refined oil supply?"
        body="Share your product, quantity and delivery requirements and our team will get back to you."
        primary={{ label: "Request a Quote", href: contactPath() }}
        secondary={{ label: "Quality & Certifications", href: routes.quality.path }}
      />
    </>
  );
}
