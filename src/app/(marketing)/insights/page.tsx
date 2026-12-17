import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { getPublishedArticles } from "@/content/insights";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { ArticleCard } from "@/components/insights/article-card";
import { EmptyState } from "@/components/common/empty-state";
import { CTASection } from "@/components/common/cta-section";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = buildPageMetadata({
  title: "Insights",
  description: `Technical articles, engineering notes, and product architecture perspectives from ${siteConfig.name}.`,
  path: "/insights",
});

export default function InsightsPage() {
  const articles = getPublishedArticles();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
        ])}
      />

      <Section surface="grid" spacing="lg">
        <Container>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Insights" }]} />
          <div className="max-w-3xl">
            <p className="mb-4 font-mono text-xs tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
              Insights &amp; Resources
            </p>
            <h1 className="text-4xl leading-[1.08] font-normal tracking-[-0.03em] text-[var(--color-text-primary)] sm:text-5xl">
              Engineering Notes &amp; Technical Perspectives.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[var(--color-text-secondary)]">
              Practical writing on web architecture, applied AI, connected hardware, and
              building maintainable software systems.
            </p>
          </div>
        </Container>
      </Section>

      <Section surface="surface" spacing="lg" bordered>
        <Container>
          {articles.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          ) : (
            <EmptyState
              eyebrow="Editorial Notes"
              title="Technical articles are in preparation."
              description="We only publish engineering notes that reflect genuine implementation learnings and verified technical depth. Check back soon for guides on web architecture, AI workflows, and IoT prototyping."
              actionLabel="Explore Our Services"
              actionHref="/services"
              icon={<BookOpen className="h-5 w-5" aria-hidden="true" />}
            />
          )}
        </Container>
      </Section>

      <CTASection />
    </>
  );
}
