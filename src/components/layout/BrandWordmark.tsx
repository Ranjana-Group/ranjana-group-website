import Image from "next/image";
import Link from "next/link";

import { company } from "@/config/site";
import { images } from "@/data/images";
import { cn } from "@/lib/cn";

/** Logo + "RANJANA / GROUP" wordmark, linking home (BrandWordmark). */
export function BrandWordmark({
  compact = false,
  onNavigate,
  className,
}: {
  compact?: boolean;
  onNavigate?: () => void;
  className?: string;
}) {
  const size = compact ? 17 : 19;
  const logoHeight = size * 2.3 - 6;
  const logoWidth = (logoHeight * images.logo.src.width) / images.logo.src.height;
  return (
    <Link
      href="/"
      onClick={onNavigate}
      aria-label={`${company.brandName} — home`}
      className={cn("inline-flex min-h-11 shrink-0 items-center gap-2.5", className)}
    >
      {/* White tile hugging the portrait artwork (3 px padding), as in Flutter. */}
      <span className="shrink-0 rounded-sm bg-white p-[3px]">
        <Image
          src={images.logo.src}
          alt=""
          className="block max-w-none"
          style={{ height: logoHeight, width: logoWidth }}
          unoptimized
          preload
        />
      </span>
      <span aria-hidden className="flex flex-col">
        <span
          className="leading-none font-bold text-white"
          style={{ fontSize: size, letterSpacing: 1.5 }}
        >
          RANJANA
        </span>
        <span
          className="mt-[3px] leading-none font-semibold text-accent"
          style={{ fontSize: size * 0.5, letterSpacing: size * 0.42 }}
        >
          GROUP
        </span>
      </span>
    </Link>
  );
}
