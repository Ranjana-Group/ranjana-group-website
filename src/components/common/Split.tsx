import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

/**
 * Two-column layout from laptop up, stacked below (SplitLayout).
 * `startFr`/`endFr` mirror the Flutter flex values.
 */
export function Split({
  start,
  end,
  startFr = 6,
  endFr = 5,
  endFirstWhenStacked = false,
  alignStart = false,
  className,
}: {
  start: ReactNode;
  end: ReactNode;
  startFr?: number;
  endFr?: number;
  endFirstWhenStacked?: boolean;
  alignStart?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-10 laptop:grid-cols-[var(--split-cols)] laptop:gap-16",
        alignStart ? "items-start" : "laptop:items-center",
        className,
      )}
      style={{ "--split-cols": `${startFr}fr ${endFr}fr` } as React.CSSProperties}
    >
      <div className={cn("min-w-0", endFirstWhenStacked && "order-2 laptop:order-1")}>{start}</div>
      <div className={cn("min-w-0", endFirstWhenStacked && "order-1 laptop:order-2")}>{end}</div>
    </div>
  );
}

/** Rounded photo with a fixed aspect ratio (SiteImageView). */
export function FramedImage({
  children,
  ratio = "4 / 3",
  className,
}: {
  children: ReactNode;
  ratio?: string;
  className?: string;
}) {
  return (
    <div
      className={cn("relative overflow-hidden rounded-md bg-placeholder", className)}
      style={{ aspectRatio: ratio }}
    >
      {children}
    </div>
  );
}
