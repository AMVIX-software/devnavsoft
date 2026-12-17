import { afterEach, describe, expect, it, vi } from "vitest";
import { services, getServiceBySlug } from "@/data/services";
import {
  getFeaturedProducts,
  getPublishedProductBySlug,
  getPublishedProducts,
} from "@/data/products";
import { getPublishedArticleBySlug, getPublishedArticles } from "@/content/insights";
import { getActiveCareerOpenings } from "@/data/careers";

const ORIGINAL_ENV = { ...process.env };

describe("Services, publication controls, sitemap, and robots", () => {
  afterEach(() => {
    process.env = { ...ORIGINAL_ENV };
    vi.resetModules();
  });

  it("defines all 9 required services with unique slugs and valid related links", () => {
    expect(services).toHaveLength(9);

    const slugSet = new Set(services.map((s) => s.slug));
    expect(slugSet.size).toBe(9);

    for (const service of services) {
      expect(service.title.length).toBeGreaterThan(3);
      expect(service.seo.title.length).toBeGreaterThan(3);
      expect(service.seo.description.length).toBeGreaterThan(20);
      expect(service.faqs.length).toBeGreaterThanOrEqual(2);
      for (const relatedSlug of service.relatedSlugs) {
        expect(getServiceBySlug(relatedSlug)).toBeDefined();
      }
    }
  });

  it("hides unpublished confidential products from public getters", () => {
    expect(getPublishedProducts()).toEqual([]);
    expect(getFeaturedProducts()).toEqual([]);
    expect(getPublishedProductBySlug("internal-concept-01")).toBeUndefined();
    expect(getPublishedProductBySlug("fitsync-ai")).toBeUndefined();
  });

  it("excludes draft articles and inactive career openings", () => {
    expect(getPublishedArticles()).toEqual([]);
    expect(getPublishedArticleBySlug("non-existent-draft")).toBeUndefined();
    expect(getActiveCareerOpenings()).toEqual([]);
  });

  it("returns empty sitemap and disallow robots when domain/indexing is disabled", async () => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    process.env.NEXT_PUBLIC_SITE_INDEXABLE = "false";

    const { default: sitemap } = await import("@/app/sitemap");
    const { default: robots } = await import("@/app/robots");

    expect(sitemap()).toEqual([]);
    expect(robots()).toEqual({
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    });
  });

  it("generates approved sitemap URLs and allows indexing when configured", async () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://example.com";
    process.env.NEXT_PUBLIC_SITE_INDEXABLE = "true";

    const { default: sitemap } = await import("@/app/sitemap");
    const { default: robots } = await import("@/app/robots");

    const entries = sitemap();
    const urls = entries.map((e) => e.url);

    expect(urls).toContain("https://example.com");
    expect(urls).toContain("https://example.com/services/web-application-development");
    expect(urls).not.toContain("https://example.com/products/internal-concept-01");
    expect(urls).not.toContain("https://example.com/products/fitsync-ai");

    expect(robots()).toEqual({
      rules: {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      sitemap: "https://example.com/sitemap.xml",
    });
  });
});
