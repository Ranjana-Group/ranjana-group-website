/* eslint-disable @next/next/no-img-element, jsx-a11y/alt-text -- rendered to an image file, not to the page */
import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";
import sharp from "sharp";

import { seoPages } from "@/config/seo.config";

/** Page-specific 1200×630 share images, generated once at build time. */
export const dynamic = "force-static";
export const dynamicParams = false;

const withImage = seoPages.filter((p) => p.ogImage && p.ogPhoto);

export function generateStaticParams() {
  return withImage.map((p) => ({ file: p.ogImage! }));
}

const W = 1200;
const H = 630;
const root = process.cwd();
const uri = (b: Buffer, type: string) => `data:${type};base64,${b.toString("base64")}`;

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const page = withImage.find((p) => p.ogImage === file);
  if (!page) return new Response("Not found", { status: 404 });

  const [photo, logo, semibold, bold] = await Promise.all([
    sharp(join(root, "public/images", page.ogPhoto!)).resize(W, H, { fit: "cover" }).jpeg({ quality: 85 }).toBuffer(),
    sharp(join(root, "public/images/brand/logo.webp")).resize(88, 88, { fit: "contain", background: "#fff" }).png().toBuffer(),
    readFile(join(root, "src/fonts/Poppins-600.ttf")),
    readFile(join(root, "src/fonts/Poppins-700.ttf")),
  ]);

  const png = await new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", fontFamily: "Poppins" }}>
        <img src={uri(photo, "image/jpeg")} width={W} height={H} style={{ position: "absolute", top: 0, left: 0 }} />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: W,
            height: H,
            display: "flex",
            backgroundImage:
              "linear-gradient(90deg, rgba(4,20,42,0.95) 0%, rgba(7,29,58,0.82) 55%, rgba(7,29,58,0.35) 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 64,
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", background: "#fff", borderRadius: 14, padding: 8, marginRight: 24 }}>
              <img src={uri(logo, "image/png")} width={88} height={88} />
            </div>
            <div style={{ display: "flex", color: "#fff", fontSize: 34, fontWeight: 600 }}>
              Ranjana Group of Industries
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", width: 96, height: 8, background: "#ff7900", marginBottom: 28 }} />
            <div style={{ display: "flex", color: "#fff", fontSize: 70, fontWeight: 700, lineHeight: 1.12, maxWidth: 920 }}>
              {page.name}
            </div>
            <div style={{ display: "flex", color: "#c3cedc", fontSize: 30, fontWeight: 600, marginTop: 24 }}>
              ranjanaindustries.com
            </div>
          </div>
        </div>
      </div>
    ),
    {
      width: W,
      height: H,
      fonts: [
        { name: "Poppins", data: semibold, weight: 600 },
        { name: "Poppins", data: bold, weight: 700 },
      ],
    },
  ).arrayBuffer();

  const jpeg = await sharp(Buffer.from(png)).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { "Content-Type": "image/jpeg" } });
}
