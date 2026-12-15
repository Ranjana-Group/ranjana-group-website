import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { PageBanner } from "@/components/common/PageBanner";
import { PageJsonLd } from "@/components/common/PageJsonLd";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProductCatalogue } from "@/components/products/ProductCatalogue";
import { ProductGrid } from "@/components/products/ProductGrid";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { productPath, routes } from "@/config/routes";
import { images } from "@/data/images";
import { products } from "@/data/products";
import { seoMetadata } from "@/lib/seo";

export const metadata: Metadata = seoMetadata(routes.products.path);

export default function ProductsPage() {
  return (
    <>
      <PageJsonLd route={routes.products} />
      <PageBanner
        image={images.storageTanks}
        eyebrow="Product Catalogue"
        title="Refined Oil Products"
        intro="Re-refined base oil (RRBO), lubricant oil and grease for lubricant blenders, manufacturers and industrial users across India."
      />
      <Section scale={0.75} label="Product catalogue">
        <h2 className="sr-only">Product range</h2>
        {/* The static HTML lists every product; the client takes over to
            apply ?q= / ?category= from the URL. */}
        <Suspense fallback={<ProductGrid items={products} />}>
          <ProductCatalogue />
        </Suspense>
      </Section>
      <Section scale={0.75} label="How the products relate">
        <SectionHeading eyebrow="Choosing a product" title="From used oil to three product groups" />
        <div className="mt-4 max-w-[760px] space-y-4 text-body">
          <p>
            Our range starts with used oil. We re-refine it into{" "}
            <Link href={productPath("base-oil")} className="text-link">
              re-refined base oil (RRBO)
            </Link>
            , supplied in Light, Medium and Heavy grades to lubricant blenders and grease manufacturers.
          </p>
          <p>
            We also make finished products from it. Choose{" "}
            <Link href={productPath("lubricants")} className="text-link">
              lubricant oil
            </Link>{" "}
            for vehicles and machinery that need a flowing lubricant, and{" "}
            <Link href={productPath("grease")} className="text-link">
              grease
            </Link>{" "}
            for bearings, gears and other points where the lubricant has to stay in place.
          </p>
        </div>
      </Section>
      <RelatedLinks path={routes.products.path} />
    </>
  );
}
