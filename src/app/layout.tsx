import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { createMetadata } from "@/lib/seo";
import { organizationJsonLd, websiteJsonLd, webApplicationJsonLd } from "@/lib/structured-data";
import { SiteAnalyticsTracker } from "@/components/ui/site-analytics-tracker";
import { InvertToggle } from "@/components/ui/invert-toggle";
import { SpeedInsights } from "@vercel/speed-insights/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = createMetadata();

export const viewport: Viewport = {
  themeColor: "#fbfaf6",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteJsonLd = {
    "@context": "https://schema.org",
    "@graph": [organizationJsonLd(), websiteJsonLd(), webApplicationJsonLd()],
  };

  return (
    <html lang="zh-CN" className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable}`}>
      <body className="min-h-screen antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }} />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("nvonly-theme")==="dark"){document.documentElement.dataset.theme="dark"}}catch(e){}`,
          }}
        />
        {children}
        <InvertToggle />
        {/* GEOInflow visitor tracker */}
        <script defer src="https://geoinflow-iota.vercel.app/script.js" data-website-id="380ac6ec-5c6e-48d3-81ee-4c2e38537675" />
        <SiteAnalyticsTracker />
        <SpeedInsights />
      </body>
    </html>
  );
}
