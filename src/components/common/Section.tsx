import Image from "next/image";
import type { ReactNode } from "react";

import type { SiteImage } from "@/data/images";
import { cn } from "@/lib/cn";

export type Tone = "white" | "grey" | "navy";

const toneClass: Record<Tone, string> = {
  white: "tone-light bg-white",
  grey: "tone-light bg-surface-muted",
  navy: "tone-navy bg-primary text-white",
};

/**
 * Page section (SiteSection): tone, vertical rhythm, content container.
 * `background` adds a darkened photo behind a navy section.
 */
export function Section({
  tone = "white",
  label,
  id,
  scale = 1,
  background,
  className,
  containerClassName,
  children,
}: {
  tone?: Tone;
  /** Accessible name for the region. */
  label?: string;
  id?: string;
  /** Vertical padding multiplier (Flutter `verticalScale`). */
  scale?: number;
  background?: SiteImage;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
}) {
  const effectiveTone = background ? "navy" : tone;
  return (
    <section
      id={id}
      aria-label={label}
      className={cn("relative isolate", toneClass[effectiveTone], className)}
      style={{ paddingBlock: `calc(var(--section-y) * ${scale})` }}
    >
      {background ? (
        <>
          <Image
            src={background.src}
            alt=""
            fill
            sizes="100vw"
            className="-z-20 object-cover"
          />
          {/* bandOverlay: uniformly dark navy → industrial blue. */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10"
            style={{
              background:
                "linear-gradient(135deg, rgba(4,20,42,0.93), rgba(7,29,58,0.88), rgba(18,63,112,0.86))",
            }}
          />
        </>
      ) : null}
      <div className={cn("container-site", containerClassName)}>{children}</div>
    </section>
  );
}
