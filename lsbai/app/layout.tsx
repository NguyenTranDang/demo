import type { Metadata } from "next";
import { Roboto_Slab, Work_Sans } from "next/font/google";
import { businessConfig } from "@/config/business";
import "./globals.css";

const displayFont = Roboto_Slab({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const bodyFont = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: `${businessConfig.businessName} | Roofing in ${businessConfig.businessLocation}`,
  description: businessConfig.heroSubtitle,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body className="bg-paper font-body text-slate-900 antialiased">{children}</body>
    </html>
  );
}
