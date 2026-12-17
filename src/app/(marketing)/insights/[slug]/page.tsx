import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPublishedArticleBySlug, getPublishedArticles } from "@/content/insights";
import { buildArticleSchema, buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { ArticleCard } from "@/components/insights/article-card";
import { CTASection } from "@/components/common/cta-section";
import { JsonLd } from "@/components/seo/json-ld";

interface InsightDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPublishedArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: InsightDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getPublishedArticleBySlug(slug);

  if (!article) {
    return buildPageMetadata({
      title: "Article Not Found",
      description: "The requested article could not be found.",
      path: `/insights/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: article.title,
    description: article.description,
    path: `/insights/${article.slug}`,
    keywords: article.tags,
    type: "article",
  });
}

export default async function InsightDetailPage({ params }: InsightDetailPageProps) {
  const { slug } = await params;
  const article = getPublishedArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getPublishedArticles()
    .filter((item) => item.slug !== article.slug)
    .slice(0, 2);

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
            { name: article.title, path: `/insights/${article.slug}` },
          ]),
          buildArticleSchema(article),
        ]}
      />

      <Section surface="grid" spacing="md">
        <Container size="narrow">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Insights", href: "/insights" },
              { label: article.title },
            ]}
          />

          <p className="font-mono text-xs tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
            {article.category} &middot; {article.readingTime}
          </p>

          <h1 className="mt-4 text-3xl leading-[1.12] font-normal tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-5xl">
            {article.title}
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-[var(--color-text-secondary)]">
            {article.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[var(--color-border-subtle)] pt-5 text-xs text-[var(--color-text-muted)]">
            <span>By {article.author}</span>
            <span>&middot;</span>
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
            {article.updatedAt ? (
              <>
                <span>&middot;</span>
                <span>Updated {formatDate(article.updatedAt)}</span>
              </>
            ) : null}
          </div>
        </Container>
      </Section>

      <Section surface="surface" spacing="lg" bordered>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Table of Contents */}
            {article.sections.length > 1 ? (
              <aside className="lg:col-span-4">
                <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-6 lg:sticky lg:top-28">
                  <p className="font-mono text-xs tracking-[0.12em] text-[var(--color-text-muted)] uppercase">
                    Contents
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {article.sections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
                        >
                          {section.heading}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            ) : null}

            {/* Article Body */}
            <article className="space-y-10 lg:col-span-8">
              {article.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24">
                  <h2 className="text-2xl font-normal tracking-[-0.02em] text-[var(--color-text-primary)]">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-relaxed text-[var(--color-text-secondary)]">
                    {section.paragraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                  {section.codeBlock ? (
                    <pre className="mt-5 overflow-x-auto rounded-xl border border-[var(--color-border-default)] bg-[var(--color-bg-dark)] p-5 font-mono text-xs leading-relaxed text-[var(--color-text-inverse)]">
                      <code>{section.codeBlock.code}</code>
                    </pre>
                  ) : null}
                </section>
              ))}

              <div className="border-t border-[var(--color-border-subtle)] pt-8">
                <Link
                  href="/insights"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-primary)] hover:text-[var(--color-accent-cobalt)]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back to Insights
                </Link>
              </div>
            </article>
          </div>
        </Container>
      </Section>

      {relatedArticles.length > 0 ? (
        <Section surface="canvas" spacing="lg" bordered>
          <Container>
            <h2 className="text-2xl font-normal tracking-[-0.02em] text-[var(--color-text-primary)]">
              More Insights
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {relatedArticles.map((item) => (
                <ArticleCard key={item.slug} article={item} />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <CTASection />
    </>
  );
}
