import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

/** Orange rule + uppercase label above a heading. */
export function Eyebrow({
  children,
  className,
  center = false,
}: {
  children: ReactNode;
  className?: string;
  center?: boolean;
}) {
  return (
    <p className={cn("flex items-center gap-3", center && "justify-center", className)}>
      <span aria-hidden className="h-0.5 w-6 shrink-0 bg-accent" />
      <span className="eyebrow" style={{ color: "var(--tone-accent)" }}>
        {children}
      </span>
    </p>
  );
}

/** Eyebrow, heading and intro (SectionHeading). Heading level defaults to h2. */
export function SectionHeading({
  title,
  eyebrow,
  intro,
  trailing,
  centered = false,
  as: Tag = "h2",
  className,
}: {
  title: string;
  eyebrow?: string;
  intro?: string;
  trailing?: ReactNode;
  centered?: boolean;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <div
      className={cn("max-w-[680px]", centered && "mx-auto text-center", className)}
    >
      {eyebrow ? (
        <Eyebrow center={centered} className="mb-3">
          {eyebrow}
        </Eyebrow>
      ) : null}
      <Tag className="h2" style={{ color: "var(--tone-fg)" }}>
        {title}
      </Tag>
      {intro ? (
        <p className="lead mt-3 whitespace-pre-line" style={{ color: "var(--tone-body)" }}>
          {intro}
        </p>
      ) : null}
      {trailing ? <div className="mt-6">{trailing}</div> : null}
    </div>
  );
}
