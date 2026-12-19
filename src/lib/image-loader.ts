/**
 * Image addresses for next/image. Production uses the WebP copies written by
 * scripts/postbuild.mjs; development serves the original file.
 */
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (process.env.NODE_ENV === "development") return `${src}?w=${width}`;
  return `/_img/${width}-${quality ?? 75}${src.replace(/\.\w+$/, "")}.webp`;
}
