import Image from "next/image";

import { whoWeAreGallery } from "@/data/images";

/**
 * Staggered 2×2 photo collage (WhoWeAreGallery): left column top/bottom,
 * right column offset downwards. Used on Home and About.
 */
export function WhoWeAreGallery({
  label = "Photos of Ranjana Group of Industries Private Limited operations and products",
}: {
  label?: string;
}) {
  const [a, b, c, d] = whoWeAreGallery;
  const tile = (img: (typeof whoWeAreGallery)[number], ratio: string) => (
    <div
      className="group relative overflow-hidden rounded-md bg-placeholder shadow-card"
      style={{ aspectRatio: ratio }}
    >
      <Image
        src={img.src}
        alt={img.alt}
        fill
        sizes="(min-width: 1024px) 22vw, 50vw"
        placeholder="blur"
        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      />
    </div>
  );
  return (
    <div role="group" aria-label={label} className="grid grid-cols-2 gap-3 tablet:gap-4">
      <div className="flex flex-col gap-3 tablet:gap-4">
        {tile(a, "4 / 5")}
        {tile(b, "4 / 3")}
      </div>
      <div className="flex flex-col gap-3 pt-8 tablet:gap-4 tablet:pt-12">
        {tile(c, "4 / 3")}
        {tile(d, "4 / 5")}
      </div>
    </div>
  );
}
