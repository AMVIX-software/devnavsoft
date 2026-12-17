import type { InsightArticle } from "@/types";

/**
 * Technical insights and engineering resources.
 * Publication control:
 * - Only articles with `published: true` appear on `/insights`, homepage,
 *   metadata, and `sitemap.ts`.
 * - Draft articles are strictly excluded from all public routes.
 */
const insightsCatalog: InsightArticle[] = [];

export function getPublishedArticles(): InsightArticle[] {
  return insightsCatalog
    .filter((article) => article.published)
    .sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
}

export function getPublishedArticleBySlug(slug: string): InsightArticle | undefined {
  return insightsCatalog.find((article) => article.published && article.slug === slug);
}
