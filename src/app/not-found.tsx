import type { Metadata } from "next";
import Link from "next/link";

import { Section } from "@/components/common/Section";
import { routes } from "@/config/routes";
import { documentTitle } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: documentTitle("Page Not Found") },
  description: "The page you are looking for does not exist or may have moved.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Section label="Page not found">
      <div className="mx-auto max-w-[640px] py-8 text-center">
        <p className="eyebrow text-accent-text">ERROR 404</p>
        <h1 className="h1 mt-3 text-ink">Page not found</h1>
        <p className="lead mt-4 text-body">The page you are looking for does not exist or may have moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn btn-primary">
            Back to Home
          </Link>
          <Link href={routes.products.path} className="btn btn-outline">
            View Products
          </Link>
        </div>
      </div>
    </Section>
  );
}
