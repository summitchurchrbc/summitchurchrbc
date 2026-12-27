import type { Metadata } from "next";
import localFont from "next/font/local";
import { GoogleAnalytics } from "@next/third-parties/google";
import { buildMetadata } from "@/lib/seo";
import { getSiteConfig } from "@/lib/content";
import "./globals.css";

// Self-hosted Latin subsets of the official Google Fonts variable files, so the
// build never has to download fonts from Google. Licenses are in app/fonts/.
const roboto = localFont({
  src: "./fonts/Roboto-Latin-Variable.woff2",
  variable: "--font-roboto",
  weight: "100 900",
  style: "normal",
  display: "swap",
});

const robotoSlab = localFont({
  src: "./fonts/RobotoSlab-Latin-Variable.woff2",
  variable: "--font-roboto-slab",
  adjustFontFallback: "Times New Roman",
  weight: "100 900",
  style: "normal",
  display: "swap",
});

const site = getSiteConfig();

export const metadata: Metadata = buildMetadata({
  title: "Summit Church Rainbow City | Sundays 10:30 | Gadsden",
  description:
    "Non-denominational church in Rainbow City, serving Gadsden and Etowah County. Sunday School 9:25, worship 10:30. Kids ministry and online service.",
  path: "/",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${roboto.variable} ${robotoSlab.variable} h-full`}>
      <body className="min-h-full">
        {children}
        {site.analyticsId && <GoogleAnalytics gaId={site.analyticsId} />}
      </body>
    </html>
  );
}
