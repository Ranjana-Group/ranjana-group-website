import { Download } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { CtaBand } from "@/components/common/CtaBand";
import { JsonLd } from "@/components/common/JsonLd";
import { PlaceholderNotice } from "@/components/common/Notice";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Split } from "@/components/common/Split";
import { EnquiryButton } from "@/components/enquiry/EnquiryDialog";
import {
  ListBlock,
  listIcons,
  ProductDocuments,
  SPEC_PENDING,
  SpecificationsTable,
} from "@/components/products/ProductDetails";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ProductGuide } from "@/components/products/ProductGuide";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { contactPath, productPath, productsPath, routes } from "@/config/routes";
import {
  distinctCategoryLabel,
  getProduct,
  products,
  relatedProducts,
} from "@/data/products";
import { pageGraph, seoMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return getProduct(slug) ? seoMetadata(productPath(slug)) : {};
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = distinctCategoryLabel(product);
  const tds = product.documents.find((d) => d.type.code === "TDS");
  const related = relatedProducts(product);
  // Hidden until real data is added in data/products.ts; they then reappear.
  const hasSpecifications = product.specifications.length > 0;
  const availableDocuments = product.documents.filter((d) => d.url);
  const hasApplicationOrPackaging = product.applications.length > 0 || product.packaging.length > 0;

  return (
    <>
      <JsonLd
        data={pageGraph(productPath(slug), {
          trail: [{ name: "Products", path: routes.products.path }],
          product,
        })}
      />
      <Section tone="grey" scale={0.75} label="Product summary">
        <Breadcrumbs
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Products", href: routes.products.path },
            ...(category ? [{ label: category, href: productsPath({ category: product.categorySlug }) }] : []),
            { label: product.name },
          ]}
        />
        <div className="mt-6">
          <Split
            startFr={5}
            endFr={6}
            alignStart
            endFirstWhenStacked
            start={
              <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-placeholder">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  placeholder="blur"
                  className="object-cover"
                />
              </div>
            }
            end={
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <p className="eyebrow text-accent-text">{(category ?? "Product category").toUpperCase()}</p>
                  {product.isDemo ? <PlaceholderNotice demo /> : null}
                  {product.isContentPending ? <PlaceholderNotice /> : null}
                </div>
                <h1 className="h1 mt-3 text-ink">{product.heading ?? product.name}</h1>
                <p className="lead mt-4 text-body">{product.shortDescription}</p>
                {product.grades.length > 0 || product.isContentPending ? (
                  <div className="mt-6">
                    <p className="eyebrow text-muted">AVAILABLE GRADES</p>
                    {product.grades.length > 0 ? (
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {product.grades.map((g) => (
                          <li key={g} className="rounded-full border border-line bg-white px-3 py-1 text-sm font-semibold text-ink">
                            {g}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-2 text-body">
                        Grades to be supplied by Ranjana Group of Industries Private Limited.
                      </p>
                    )}
                  </div>
                ) : null}
                <div className="mt-8 flex flex-wrap gap-4">
                  <EnquiryButton type="quote" productSlug={product.slug} className="btn btn-primary">
                    Request a Quote
                  </EnquiryButton>
                  {tds?.url ? (
                    <a href={tds.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                      <Download aria-hidden size={18} />
                      Download TDS
                    </a>
                  ) : null}
                </div>
              </div>
            }
          />
        </div>
      </Section>
      <Section label="Product overview">
        <SectionHeading eyebrow="Overview" title="Product guide" />
        <ProductGuide slug={product.slug} />
      </Section>
      {hasSpecifications ? (
        <Section tone="grey" label="Technical specifications">
          <SectionHeading
            eyebrow="Technical Data"
            title="Technical specifications"
            intro={`"${SPEC_PENDING}" marks values awaiting verified data sheets.`}
            trailing={product.isDemo ? <PlaceholderNotice demo /> : undefined}
          />
          <div className="mt-6">
            <SpecificationsTable rows={product.specifications} />
          </div>
        </Section>
      ) : null}
      {hasApplicationOrPackaging ? (
        <Section tone={hasSpecifications ? undefined : "grey"} label="Applications and packaging">
          <div className="grid grid-cols-1 gap-8 tablet:grid-cols-2">
            <ListBlock title="Applications" icon={listIcons.applications} items={product.applications} />
            <ListBlock title="Packaging options" icon={listIcons.packaging} items={product.packaging} />
          </div>
        </Section>
      ) : null}
      {availableDocuments.length > 0 ? (
        <Section tone="grey" label="Documents">
          <SectionHeading eyebrow="Downloads" title="TDS & SDS documents" />
          <div className="mt-6">
            <ProductDocuments documents={availableDocuments} />
          </div>
        </Section>
      ) : null}
      {related.length > 0 ? (
        <Section label="Related products">
          <SectionHeading eyebrow="Explore More" title="Related products" />
          <div className="mt-6">
            <ProductGrid items={related} />
          </div>
        </Section>
      ) : null}
      <RelatedLinks path={productPath(slug)} />
      <CtaBand
        label="Product enquiry"
        title={`Interested in ${product.name}?`}
        body="Tell us the grade, quantity and delivery location you need, and our team will respond to your enquiry."
        primary={{ label: "Request a Quote", href: contactPath(product.slug) }}
        secondary={{ label: "View All Products", href: routes.products.path }}
      />
    </>
  );
}
