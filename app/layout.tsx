import type { Metadata } from "next";
import { Noto_Kufi_Arabic, IBM_Plex_Sans_Arabic, Fraunces, Inter } from "next/font/google";
import "./globals.css";

// Font choices match Section 7/15 of the Lahazaty UX design package exactly.
const kufi = Noto_Kufi_Arabic({ subsets: ["arabic"], weight: ["500", "600", "700"], variable: "--font-kufi" });
const plexAr = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "600"], variable: "--font-plex-ar" });
const fraunces = Fraunces({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-fraunces" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "لحظاتي",
  description: "منصّة عربية أولًا للدعوات الرقمية وإدارة الفعاليات",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${kufi.variable} ${plexAr.variable} ${fraunces.variable} ${inter.variable} font-body-ar bg-neutral-900 text-ink`}
      >
        {children}
      </body>
    </html>
  );
}
