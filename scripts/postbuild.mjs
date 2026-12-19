/**
 * Runs after `next build` to finish the static export in out/:
 * removes the empty job placeholder, fixes page-data file names on Windows,
 * and writes a WebP copy of every photo for each width and quality next/image
 * can ask for (see src/lib/image-loader.ts). Photos are never enlarged.
 */
import { mkdir, readdir, rename, rm } from "node:fs/promises";
import { dirname, join } from "node:path";

import sharp from "sharp";

// Keep in step with `images` in next.config.ts.
const widths = [128, 256, 384, 640, 828, 1200, 1600, 2400];
const qualities = [50, 75];
const out = "out";

// Placeholder for "no job openings" (src/app/career/[slug]/page.tsx).
for (const f of await readdir(join(out, "career")).catch(() => [])) {
  if (f.startsWith("_none")) await rm(join(out, "career", f), { recursive: true });
}

// On Windows, Next.js writes page data as __next.products/__PAGE__.txt, but the
// browser asks for __next.products.__PAGE__.txt. Flatten those folders.
async function flatten(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const path = join(dir, entry.name);
    if (!entry.name.startsWith("__next.")) {
      if (entry.name !== "_next" && entry.name !== "images") await flatten(path);
      continue;
    }
    for (const file of await readdir(path, { recursive: true, withFileTypes: true })) {
      if (!file.isFile()) continue;
      const from = join(file.parentPath, file.name);
      await rename(from, join(dir, from.slice(dir.length + 1).replace(/[\\/]/g, ".")));
    }
    await rm(path, { recursive: true });
  }
}
await flatten(out);

await rm(join(out, "_img"), { recursive: true, force: true });
const files = (
  await Promise.all(
    ["_next/static/media", "images"].map(async (dir) =>
      (await readdir(join(out, dir), { recursive: true })).map((f) => join(dir, f)),
    ),
  )
)
  .flat()
  .filter((f) => /\.(webp|png|jpe?g)$/.test(f));

let count = 0;
for (const file of files) {
  await Promise.all(
    widths.flatMap((width) =>
      qualities.map(async (quality) => {
        const target = join(out, "_img", `${width}-${quality}`, file.replace(/\.\w+$/, ".webp"));
        await mkdir(dirname(target), { recursive: true });
        await sharp(join(out, file)).resize({ width, withoutEnlargement: true }).webp({ quality }).toFile(target);
        count++;
      }),
    ),
  );
}
console.log(`${files.length} photos, ${count} resized copies`);
