import Link from "next/link";
import type { ReactNode } from "react";

import { Section } from "./Section";

/** Navy call-to-action band with an orange left rule (CtaBand). */
export function CtaBand({
  title,
  body,
  primary,
  secondary,
  label = "Business enquiry",
}: {
  title: string;
  body: string;
  primary: { label: string; href: string } | ReactNode;
  secondary?: { label: string; href: string };
  label?: string;
}) {
  return (
    <Section tone="navy" scale={0.8} label={label}>
      <div className="flex flex-col gap-6 border-l-[3px] border-accent pl-6 laptop:flex-row laptop:items-center laptop:gap-12">
        <div className="flex-1">
          <h2 className="h2 text-white">{title}</h2>
          <p className="lead mt-3 text-on-primary-muted">{body}</p>
        </div>
        <div className="flex flex-wrap gap-4">
          {isLink(primary) ? (
            <Link href={primary.href} className="btn btn-primary">
              {primary.label}
            </Link>
          ) : (
            primary
          )}
          {secondary ? (
            <Link href={secondary.href} className="btn btn-outline-light">
              {secondary.label}
            </Link>
          ) : null}
        </div>
      </div>
    </Section>
  );
}

const isLink = (v: unknown): v is { label: string; href: string } =>
  typeof v === "object" && v !== null && "href" in v && "label" in v;
