import type { Metadata } from "next";

/** Robots directives. Indexable pages allow large image previews. */
export const robotsFor = (noIndex: boolean): Metadata["robots"] =>
  noIndex
    ? { index: false, follow: true }
    : { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 };
