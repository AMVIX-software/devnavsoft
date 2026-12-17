import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/config/env.config";
import { services } from "@/data/services";
import { getPublishedProducts } from "@/data/products";
import { getPublishedArticles } from "@/content/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  // Do not generate fake canonical URLs before a valid production domain is configured.
  if (!siteUrl) {
    return [];
  }

  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/products",
    "/solutions",
    "/technologies",
    "/academy",
    "/insights",
    "/careers",
    "/contact",
  ].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1 : 0.8,
  }));

  const serviceRoutes = services.map((service) => ({
    url: `${siteUrl}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const productRoutes = getPublishedProducts().map((product) => ({
    url: `${siteUrl}/products/${product.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const insightRoutes = getPublishedArticles().map((article) => ({
    url: `${siteUrl}/insights/${article.slug}`,
    lastModified: new Date(article.updatedAt || article.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...productRoutes, ...insightRoutes];
}
