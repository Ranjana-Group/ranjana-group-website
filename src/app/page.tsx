import type { Metadata } from "next";

import { JsonLd } from "@/components/common/JsonLd";
import {
  AchievementsSection,
  ClientsSection,
  HeroBanner,
  HomeEnquirySection,
  IntroSection,
  LeadershipSection,
  ManufacturingQualitySection,
  ProductsSection,
} from "@/components/home/HomeSections";
import { pageGraph, seoMetadata } from "@/lib/seo";

export const metadata: Metadata = seoMetadata("/");

export default function HomePage() {
  return (
    <>
      <JsonLd data={pageGraph("/")} />
      <HeroBanner />
      <IntroSection />
      <ProductsSection />
      <ClientsSection />
      <LeadershipSection />
      <AchievementsSection />
      <ManufacturingQualitySection />
      <HomeEnquirySection />
    </>
  );
}
