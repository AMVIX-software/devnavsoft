import type { Metadata } from "next";
import { getSiteUrl, isSiteIndexable } from "@/config/env.config";
import { siteConfig } from "@/config/site.config";
import type { InsightArticle, Product, ServiceItem } from "@/types";

interface PageMetadataOptions {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  noIndex?: boolean;
  type?: "website" | "article";
}

export function buildPageMetadata({
  title,
  description,
  path = "/",
  keywords,
  noIndex = false,
  type = "website",
}: PageMetadataOptions): Metadata {
  const siteUrl = getSiteUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = siteUrl
    ? normalizedPath === "/"
      ? siteUrl
      : `${siteUrl}${normalizedPath}`
    : undefined;

  const allowIndexing = isSiteIndexable() && !noIndex;

  return {
    title,
    description,
    keywords,
    alternates: canonicalUrl ? { canonical: canonicalUrl } : undefined,
    robots: allowIndexing
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      type,
      siteName: siteConfig.name,
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
    },
  };
}

export function buildOrganizationSchema(): Record<string, unknown> {
  const siteUrl = getSiteUrl();
  const sameAs = [
    siteConfig.social.linkedin,
    siteConfig.social.github,
    siteConfig.social.x,
    siteConfig.social.instagram,
    siteConfig.social.facebook,
  ].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    description: siteConfig.description,
    ...(siteUrl ? { url: siteUrl } : {}),
    ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
    ...(siteConfig.contact.phone ? { telephone: siteConfig.contact.phone } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildWebSiteSchema(): Record<string, unknown> {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    description: siteConfig.description,
    ...(siteUrl ? { url: siteUrl } : {}),
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => {
      const normalizedPath = item.path.startsWith("/") ? item.path : `/${item.path}`;
      return {
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        ...(siteUrl ? { item: `${siteUrl}${normalizedPath}` } : {}),
      };
    }),
  };
}

export function buildServiceSchema(service: ServiceItem): Record<string, unknown> {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seo.description,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      ...(siteUrl ? { url: siteUrl } : {}),
    },
    ...(siteUrl ? { url: `${siteUrl}/services/${service.slug}` } : {}),
  };
}

export function buildArticleSchema(article: InsightArticle): Record<string, unknown> {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    ...(article.updatedAt ? { dateModified: article.updatedAt } : {}),
    author: {
      "@type": "Person",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    ...(siteUrl ? { mainEntityOfPage: `${siteUrl}/insights/${article.slug}` } : {}),
  };
}

export function buildSoftwareApplicationSchema(
  product: Product
): Record<string, unknown> {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    description: product.description,
    applicationCategory: product.category,
    operatingSystem: "Web",
    creator: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    ...(product.websiteUrl
      ? { url: product.websiteUrl }
      : siteUrl
        ? { url: `${siteUrl}/products/${product.slug}` }
        : {}),
  };
}
