import { ArrowRight, CircleCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { EnquiryButton } from "@/components/enquiry/EnquiryDialog";
import { productPath } from "@/config/routes";
import { distinctCategoryLabel, type Product } from "@/data/products";

/**
 * Product card (ProductCard): photo, name, description, up to three
 * applications (or the confirmed grades while applications are pending), "Request an Enquiry" (opens the dialog with the product
 * preselected) and a details arrow. Hover lifts the border and shadow and
 * zooms the photo slightly.
 */
export function ProductCard({ product }: { product: Product }) {
  const href = productPath(product.slug);
  const category = distinctCategoryLabel(product);
  const showGrades = product.applications.length === 0 && product.grades.length > 0;
  const listTitle = showGrades ? "Available grades" : "Applications";
  const items = showGrades ? product.grades : product.applications;
  return (
    <article className="card card-hover group flex h-full flex-col overflow-hidden">
      <Link href={href} className="flex flex-1 flex-col" aria-label={`${product.name} — view details`}>
        <div className="relative aspect-[3/2] overflow-hidden bg-placeholder">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 600px) 50vw, 100vw"
            placeholder="blur"
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          />
          {category ? (
            <span className="absolute top-3 left-3 rounded-xs bg-primary/85 px-2 py-0.5 text-xs font-bold tracking-[0.07em] text-white uppercase">
              {category}
            </span>
          ) : null}
        </div>
        <div className="flex flex-1 flex-col px-[var(--card-pad)] pt-[var(--card-pad)]">
          <h3 className="h3 line-clamp-2 font-bold text-primary">{product.name}</h3>
          <p className="mt-2 line-clamp-3 leading-[1.5] text-body">{product.shortDescription}</p>
          <hr className="mt-4 border-line" />
          <p aria-hidden className="mt-3 text-xs font-bold tracking-[0.08em] text-accent-text uppercase">
            {listTitle}
          </p>
          <ul
            className="mt-1 space-y-0.5 text-[13px] leading-[1.6] text-ink"
            aria-label={`${listTitle}: ${items.length ? items.join(", ") : "To be confirmed"}`}
          >
            {items.length === 0 ? (
              <li>To be confirmed</li>
            ) : (
              items.slice(0, 3).map((a) => (
                <li key={a} className="flex items-center gap-1.5">
                  <CircleCheck aria-hidden size={14} className="shrink-0 fill-accent text-white" />
                  <span className="truncate">{a}</span>
                </li>
              ))
            )}
          </ul>
        </div>
      </Link>
      <div className="flex items-center gap-2 px-[var(--card-pad)] pt-4 pb-[var(--card-pad)]">
        <EnquiryButton
          productSlug={product.slug}
          className="btn btn-primary btn-sm flex-1"
          ariaLabel={`Request an enquiry for ${product.name}`}
        >
          <span className="truncate">Request an Enquiry</span>
        </EnquiryButton>
        <Link
          href={href}
          aria-label={`View ${product.name} details`}
          title={`View ${product.name} details`}
          className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-primary transition-colors hover:bg-primary/5"
        >
          <ArrowRight aria-hidden size={20} />
        </Link>
      </div>
    </article>
  );
}
