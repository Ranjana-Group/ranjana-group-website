import type { ReactNode } from "react";

import type { FeatureItem, KeyFigure } from "@/data/content";
import { cn } from "@/lib/cn";

/** Icon + title + body card (FeatureCard on CardSurface). */
export function FeatureCard({
  item,
  footer,
  dark = false,
}: {
  item: FeatureItem;
  footer?: ReactNode;
  dark?: boolean;
}) {
  const Icon = item.icon;
  return (
    <article
      className={cn("h-full", dark ? "card-dark" : "card card-hover")}
      style={{ padding: "var(--card-pad)" }}
    >
      <Icon
        aria-hidden
        size={24}
        className={dark ? "text-accent" : "text-accent-text"}
      />
      <h3 className="h3 mt-3" style={{ color: "var(--tone-fg)" }}>
        {item.title}
      </h3>
      <p className="mt-2 whitespace-pre-line" style={{ color: "var(--tone-body)" }}>
        {item.body}
      </p>
      {footer ? <div className="mt-4">{footer}</div> : null}
    </article>
  );
}

/** Responsive grid used for feature cards (GridPresets.features: 1 / 2 / 3). */
export function FeatureGrid({
  items,
  className,
}: {
  items: FeatureItem[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-4 tablet:grid-cols-2 tablet:gap-6 laptop:grid-cols-3",
        className,
      )}
    >
      {items.map((item) => (
        <FeatureCard key={item.title} item={item} />
      ))}
    </div>
  );
}

/** Numbered feature cards ("STAGE 01"), equal heights per row. */
export function NumberedCards({
  items,
  label = "STAGE",
  columns = "tablet:grid-cols-3",
}: {
  items: FeatureItem[];
  label?: string;
  /** Tailwind column classes above mobile. */
  columns?: string;
}) {
  return (
    <div className={cn("grid grid-cols-1 gap-4", columns)}>
      {items.map((item, i) => {
        const Icon = item.icon;
        return (
          <article
            key={item.title}
            className="card card-hover h-full"
            style={{ padding: "var(--card-pad)" }}
          >
            <div className="flex items-center">
              <span className="grid size-12 place-items-center rounded-md bg-notice-bg">
                <Icon aria-hidden size={26} className="text-accent-text" />
              </span>
              <span
                aria-hidden
                className="ml-auto text-xs font-bold tracking-[0.1em] text-muted"
              >
                {label} {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="h3 mt-4 font-bold text-primary">{item.title}</h3>
            <p className="mt-2 whitespace-pre-line leading-[1.6] text-body">
              {item.body}
            </p>
          </article>
        );
      })}
    </div>
  );
}

/** Key figures with an orange left rule (KeyFigures + StatTile). Null values are hidden. */
export function KeyFigures({ figures }: { figures: KeyFigure[] }) {
  const shown = figures.filter((f): f is { label: string; value: string } => f.value != null);
  if (shown.length === 0) return null;
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-8 laptop:grid-cols-4">
      {shown.map((f) => (
        <div key={f.label} className="border-l-2 border-accent pl-4">
          <dd
            className={cn(
              "font-bold leading-[1.1]",
              f.value.length <= 8 ? "text-[36px]" : "text-[22px]",
            )}
            style={{ color: "var(--tone-fg)" }}
          >
            {f.value}
          </dd>
          <dt className="mt-1 text-[13px]" style={{ color: "var(--tone-body)" }}>
            {f.label}
          </dt>
        </div>
      ))}
    </dl>
  );
}
