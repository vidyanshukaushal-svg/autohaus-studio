import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://autohaus-studio.example"
  ),
  title: "AUTOHAUS STUDIO — Automotive Detailing & Modification",
  description:
    "Bespoke automotive detailing, paint correction, ceramic protection, and precision customization.",
  openGraph: {
    title: "AUTOHAUS STUDIO — Automotive Detailing & Modification",
    description:
      "Bespoke automotive detailing, paint correction, ceramic protection, and precision customization.",
    type: "website",
    siteName: "AUTOHAUS STUDIO",
    images: [
      {
        url: "/images/hero-car.jpg",
        width: 1200,
        height: 675,
        alt: "AUTOHAUS STUDIO minimalist automotive detailing studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AUTOHAUS STUDIO — Automotive Detailing & Modification",
    description:
      "Bespoke automotive detailing, paint correction, ceramic protection, and precision customization.",
    images: ["/images/hero-car.jpg"],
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
