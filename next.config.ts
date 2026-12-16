import type { NextConfig } from "next";

/**
 * Static export for Firebase Hosting: `npm run build` writes plain files to
 * out/. Redirects, security headers and caching are in firebase.json, because
 * a static export has no Next.js server. Unknown slugs return a real 404.
 */
const nextConfig: NextConfig = {
  output: "export",
  reactStrictMode: true,
  images: {
    // Resized copies are made at build time by scripts/postbuild.mjs.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [640, 828, 1200, 1600, 2400],
    imageSizes: [128, 256, 384],
    qualities: [50, 75],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
