import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { STUDIO_CONFIG } from "@/lib/studioConfig";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? STUDIO_CONFIG.seo.siteUrlFallback
  ),
  title: STUDIO_CONFIG.seo.title,
  description: STUDIO_CONFIG.seo.description,
  openGraph: {
    title: STUDIO_CONFIG.seo.title,
    description: STUDIO_CONFIG.seo.description,
    type: "website",
    siteName: STUDIO_CONFIG.brandName,
    images: [
      {
        url: STUDIO_CONFIG.seo.ogImage,
        width: 1200,
        height: 675,
        alt: STUDIO_CONFIG.seo.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: STUDIO_CONFIG.seo.title,
    description: STUDIO_CONFIG.seo.description,
    images: [STUDIO_CONFIG.seo.ogImage],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F5F5F7] text-[#1D1D1F] selection:bg-[#1D1D1F] selection:text-[#F5F5F7]">
        {children}
      </body>
    </html>
  );
}
