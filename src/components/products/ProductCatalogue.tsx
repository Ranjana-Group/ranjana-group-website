"use client";

import { Search, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

import { PlaceholderNotice } from "@/components/common/Notice";
import { productsPath } from "@/config/routes";
import {
  categories,
  filterProducts,
  hasMultiProductCategory,
  products,
} from "@/data/products";
import { cn } from "@/lib/cn";

import { ProductGrid } from "./ProductGrid";

const URL_SYNC_MS = 400;
const ALL = "All products";

/**
 * Catalogue listing. Filter state lives in the URL (`?category=…&q=…`) so
 * filtered views are shareable; search filters live as you type and syncs
 * the URL after a short pause without adding history entries.
 */
export function ProductCatalogue() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const urlQ = params.get("q") ?? "";
  const category = params.get("category");
  const [search, setSearch] = useState(urlQ);
  const timer = useRef<number | undefined>(undefined);

  // URL changed externally (back/forward, shared link): reflect it.
  const lastUrlQ = useRef(urlQ);
  useEffect(() => {
    if (urlQ !== lastUrlQ.current) {
      lastUrlQ.current = urlQ;
      setSearch(urlQ);
    }
  }, [urlQ]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const results = useMemo(() => filterProducts(products, { category, search }), [category, search]);
  const showFilter = hasMultiProductCategory(products) || category != null;
  const hasFilters = Boolean(search.trim() || category);

  const navigate = (q: string, cat: string | null, push: boolean) => {
    const url = productsPath({ q: q.trim() || undefined, category: cat ?? undefined });
    lastUrlQ.current = q.trim();
    if (push) router.push(url, { scroll: false });
    else router.replace(url, { scroll: false });
  };

  const onSearch = (value: string) => {
    setSearch(value);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => navigate(value, category, false), URL_SYNC_MS);
  };
  const onCategory = (slug: string | null) => {
    window.clearTimeout(timer.current);
    navigate(search, slug, true);
  };
  const clear = () => {
    window.clearTimeout(timer.current);
    setSearch("");
    lastUrlQ.current = "";
    router.push(pathname, { scroll: false });
  };

  const searchField = (
    <div className="relative">
      <label htmlFor="product-search" className="sr-only">
        Search products
      </label>
      <Search aria-hidden size={20} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted" />
      <input
        id="product-search"
        type="search"
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        placeholder="Search products"
        autoComplete="off"
        className="field pr-11 pl-10"
      />
      {search ? (
        <button
          type="button"
          onClick={() => onSearch("")}
          aria-label="Clear search"
          className="absolute top-1/2 right-1 grid size-10 -translate-y-1/2 place-items-center rounded-full text-muted hover:text-ink"
        >
          <X aria-hidden size={18} />
        </button>
      ) : null}
    </div>
  );

  const filter = showFilter ? (
    <div role="radiogroup" aria-label="Product categories">
      <p className="eyebrow mb-3 text-muted">CATEGORIES</p>
      <div className="flex flex-wrap gap-2 laptop:flex-col laptop:items-stretch">
        {[{ slug: null as string | null, name: ALL }, ...categories].map((c) => {
          const on = (category ?? null) === c.slug;
          return (
            <button
              key={c.slug ?? "all"}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onCategory(c.slug)}
              className={cn(
                "min-h-10 rounded-full border px-4 text-left text-sm font-semibold transition-colors laptop:rounded-md",
                on ? "border-primary bg-primary text-white" : "border-line bg-white text-ink hover:border-primary",
              )}
            >
              {c.name}
            </button>
          );
        })}
      </div>
    </div>
  ) : null;

  return (
    <div className="flex flex-col gap-8 laptop:flex-row laptop:gap-12">
      <div className="flex flex-col gap-6 laptop:w-[260px] laptop:shrink-0">
        {searchField}
        {filter}
      </div>
      <div className="min-w-0 flex-1">
        {results.length === 0 ? (
          <div className="card rounded-md p-8 text-center">
            <h2 className="h3">No products found</h2>
            <p className="mt-2 text-body">
              {hasFilters
                ? "No products match your search or category. Try different terms or clear the filters."
                : "The product catalogue is being prepared."}
            </p>
            {hasFilters ? (
              <button type="button" onClick={clear} className="btn btn-outline mt-6">
                Clear filters
              </button>
            ) : null}
          </div>
        ) : (
          <>
            <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2">
              <p aria-live="polite" className="text-[15px] text-body">
                Showing {results.length} {results.length === 1 ? "result" : "results"}
              </p>
              {results.some((p) => p.isDemo) ? <PlaceholderNotice demo /> : null}
              {results.some((p) => p.isContentPending) ? <PlaceholderNotice /> : null}
            </div>
            <ProductGrid items={results} />
          </>
        )}
      </div>
    </div>
  );
}
