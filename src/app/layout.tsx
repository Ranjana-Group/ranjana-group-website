import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import { EnquiryDialogProvider } from "@/components/enquiry/EnquiryDialog";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { Header } from "@/components/layout/Header";
import { Analytics } from "@/components/seo/Analytics";
import { company, SEO_BRAND, SITE_URL } from "@/config/site";

import "./globals.css";

/** Poppins 400–700 (OFL), self-hosted Latin WOFF2. The TTFs draw share images. */
const poppins = localFont({
  src: [
    { path: "../fonts/Poppins-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/Poppins-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/Poppins-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/Poppins-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: company.brandName,
  title: { default: SEO_BRAND, template: `%s | ${SEO_BRAND}` },
  description:
    "Re-refined base oil (RRBO), lubricant oil and industrial grease from Ranjana Group of Industries, MIDC Butibori, Nagpur. B2B supply across India.",
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    apple: [{ url: "/icons/Icon-192.png" }],
  },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#071D3A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html data-scroll-behavior="smooth" lang="en-IN" className={poppins.variable}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-sm bg-accent px-4 py-2 font-semibold text-primary focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <EnquiryDialogProvider>
          <Header />
          {/* Pages start below the fixed header; banners slide under it. */}
          <main id="main" className="flex-1 pt-[var(--header-h)]">
            {children}
          </main>
          <Footer />
          <FloatingActions />
        </EnquiryDialogProvider>
        <Analytics />
      </body>
    </html>
  );
}
