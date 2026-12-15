import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Section } from "@/components/common/Section";
import { linkBlurbs, seoPage } from "@/config/seo.config";
import { cn } from "@/lib/cn";

/** Contextual links to the pages a reader of this one is likely to need. */
export function RelatedLinks({ path, tone = "grey" }: { path: string; tone?: "white" | "grey" }) {
  const { related } = seoPage(path);
  if (related.length === 0) return null;
  return (
    <Section tone={tone} scale={0.6} label="Related pages">
      <h2 className="h4">Related information</h2>
      <ul
        className={cn(
          "mt-5 grid grid-cols-1 gap-4 tablet:grid-cols-2",
          related.length === 4 && "laptop:grid-cols-4",
          related.length === 3 && "laptop:grid-cols-3",
        )}
      >
        {related.map((to) => {
          const { label, blurb } = linkBlurbs[to];
          return (
            <li key={to}>
              <Link href={to} className="card card-hover group flex h-full flex-col rounded-md p-5">
                <span className="flex items-center gap-2 font-semibold text-accent-text">
                  <span className="group-hover:underline">{label}</span>
                  <ArrowRight aria-hidden size={16} className="shrink-0" />
                </span>
                <span className="mt-1 text-[14px] text-body">{blurb}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
