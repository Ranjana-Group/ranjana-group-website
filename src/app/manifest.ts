import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/** Web app manifest (same values as web/manifest.json). */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ranjana Group of Industries Private Limited",
    short_name: "Ranjana",
    description: "Ranjana Group of Industries Private Limited corporate website.",
    start_url: "/",
    display: "standalone",
    background_color: "#10243A",
    theme_color: "#10243A",
    icons: [
      { src: "/icons/Icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/Icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/Icon-maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icons/Icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
