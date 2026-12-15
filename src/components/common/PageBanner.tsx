import Image from "next/image";
import type { ReactNode } from "react";

import type { SiteImage } from "@/data/images";
import { cn } from "@/lib/cn";

import { Eyebrow } from "./SectionHeading";

/**
 * Full-bleed page banner (PageHeader): photo + navy overlay, eyebrow, H1,
 * intro and optional actions. It slides under the fixed transparent header
 * (negative top margin), so the photo starts at the top of the window.
 */
export function PageBanner({
  title,
  eyebrow,
  intro,
  image,
  actions,
  compact = false,
  cinematic = true,
}: {
  title: string;
  eyebrow?: string;
  intro?: string;
  image?: SiteImage;
  actions?: ReactNode;
  compact?: boolean;
  /** False on pages with a solid header (Partner, Career): no slide-under. */
  cinematic?: boolean;
}) {
  const top = cinematic ? "var(--header-h) + " : "";
  return (
    <header
      className={cn(
        "tone-navy relative isolate flex items-center overflow-hidden bg-primary text-white",
        cinematic && "-mt-[var(--header-h)]",
        !compact &&
          "min-h-[calc(var(--header-h)+180px)] mobile:min-h-[calc(var(--header-h)+200px)] tablet:min-h-[calc(var(--header-h)+240px)] laptop:min-h-[calc(var(--header-h)+280px)] xl:min-h-[calc(var(--header-h)+320px)]",
      )}
      style={{
        paddingTop: compact
          ? `calc(${top}32px)`
          : `calc(${top}var(--section-y) * 0.75)`,
        paddingBottom: compact ? "32px" : "calc(var(--section-y) * 0.75)",
      }}
    >
      {image ? (
        <>
          <Image
            src={image.src}
            alt=""
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            // Under an 80% navy overlay: stronger compression is not visible.
            quality={50}
            placeholder="blur"
            className="-z-20 object-cover"
          />
          {/* heroOverlayNarrow below 1024 px, heroOverlayWide above. */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,20,42,0.80),rgba(7,29,58,0.82),rgba(4,20,42,0.95))] laptop:bg-[linear-gradient(90deg,rgba(4,20,42,0.94)_0%,rgba(7,29,58,0.78)_50%,rgba(7,29,58,0.30)_100%)]"
          />
        </>
      ) : null}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-accent" />
      <div className="container-site">
        {eyebrow ? <Eyebrow className="mb-3">{eyebrow}</Eyebrow> : null}
        <h1 className="h1 text-white">{title}</h1>
        {intro ? (
          <p className="lead mt-3 max-w-[760px] text-on-primary-muted">{intro}</p>
        ) : null}
        {actions ? <div className="mt-6 flex flex-wrap gap-3">{actions}</div> : null}
      </div>
    </header>
  );
}
