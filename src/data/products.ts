import type { Product } from "@/types";

/**
 * Proprietary Products Registry
 *
 * Publication control rules:
 * - Only products with `published: true` are exposed on public pages, metadata,
 *   sitemaps, or client components.
 * - Confidential internal product concepts (such as FitSync AI) remain
 *   unpublished (`published: false`, `featured: false`) and their detailed
 *   specifications live solely in private internal documentation (`docs/`).
 */
const productsCatalog: Product[] = [
  {
    id: "internal-concept-01",
    slug: "internal-concept-01",
    name: "Confidential R&D Concept",
    tagline: "Internal research initiative",
    description:
      "Unpublished internal research concept reserved for private development.",
    category: "Research",
    status: "concept",
    features: [],
    targetAudience: [],
    technologies: [],
    published: false,
    featured: false,
  },
];

export function getPublishedProducts(): Product[] {
  return productsCatalog.filter((product) => product.published);
}

export function getFeaturedProducts(): Product[] {
  return productsCatalog.filter((product) => product.published && product.featured);
}

export function getPublishedProductBySlug(slug: string): Product | undefined {
  return productsCatalog.find((product) => product.published && product.slug === slug);
}
