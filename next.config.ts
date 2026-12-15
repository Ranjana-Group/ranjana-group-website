import type { NextConfig } from "next";

/**
 * Static corporate site: every page is prerendered at build time.
 * Cache Components is intentionally off: there is no request-time data,
 * and unknown product / article slugs must return a real 404
 * (`dynamicParams = false`), which Cache Components does not support.
 */
const securityHeaders = [
  // Same value the live Firebase site sends.
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    qualities: [50, 75],
    formats: ["image/avif", "image/webp"],
    // A year: image URLs change whenever a photo is replaced (new file name).
    minimumCacheTTL: 31536000,
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      // Canonical host is the bare domain (matches the live Firebase site).
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.ranjanaindustries.com" }],
        destination: "https://ranjanaindustries.com/:path*",
        permanent: true,
      },
      // Firebase served clean URLs: keep old .html variants working.
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/:path*.html", destination: "/:path*", permanent: true },
    ];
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
