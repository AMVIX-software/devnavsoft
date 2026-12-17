import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { getSiteUrl, isSiteIndexable } from "@/config/env.config";
import { siteConfig } from "@/config/site.config";
import { JsonLd } from "@/components/seo/json-ld";
import { buildOrganizationSchema, buildWebSiteSchema } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans-loaded",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-loaded",
  display: "swap",
});

const siteUrl = getSiteUrl();
const allowIndexing = isSiteIndexable();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f3f2ef",
};

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: `${siteConfig.name} | Software Development & Technology Solutions`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  icons:
    siteConfig.shortName.trim().toLowerCase() === "devnavsoft"
      ? { icon: "/brand/devnavsoft-mark.png" }
      : undefined,
  robots: allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Software Development & Technology Solutions`,
    description: siteConfig.description,
    ...(siteUrl ? { url: siteUrl } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Software Development & Technology Solutions`,
    description: siteConfig.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-[var(--color-bg-canvas)] text-[var(--color-text-primary)] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[var(--color-accent-primary)] focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[var(--color-text-inverse)]"
        >
          Skip to main content
        </a>
        <JsonLd data={[buildOrganizationSchema(), buildWebSiteSchema()]} />
        {children}
      </body>
    </html>
  );
}
