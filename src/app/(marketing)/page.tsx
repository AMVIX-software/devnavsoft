import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { buildPageMetadata } from "@/lib/seo";
import { services } from "@/data/services";
import { getPublishedProducts } from "@/data/products";
import { getApprovedTechnologiesByCategory } from "@/data/technologies";
import { solutions } from "@/data/solutions";
import { getPublishedArticles } from "@/content/insights";
import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { RevealAnimation } from "@/components/common/reveal-animation";
import { Button } from "@/components/ui/button";
import { HeroSection } from "@/components/home/hero-section";
import { ProcessSection } from "@/components/home/process-section";
import { ServiceCard } from "@/components/services/service-card";
import { ProductCard } from "@/components/products/product-card";
import { TechnologyGrid } from "@/components/common/technology-grid";
import { ArticleCard } from "@/components/insights/article-card";
import { CTASection } from "@/components/common/cta-section";

export const metadata: Metadata = buildPageMetadata({
  title: `${siteConfig.name} | Software Development & Technology Solutions`,
  description: siteConfig.description,
  path: "/",
  keywords: [
    "software development company",
    "web application development",
    "mobile app development",
    "custom software solutions",
    "AI development services",
    "IoT development services",
    "SaaS product development",
    "technical training",
  ],
});

const businessDivisions = [
  {
    code: "01",
    title: "Technology Services",
    description:
      "End-to-end engineering for web applications, mobile platforms, custom internal tools, AI workflows, and connected IoT prototypes.",
    href: "/services",
    linkLabel: "Explore services",
  },
  {
    code: "02",
    title: "Products and Innovation",
    description:
      "Focused internal research and proprietary software development exploring practical applications of AI, connected hardware, and SaaS.",
    href: "/products",
    linkLabel: "Our product approach",
  },
  {
    code: "03",
    title: "Learning and Mentorship",
    description:
      "Practical workshops, project-based technical training, and engineering mentorship helping learners build real-world foundations.",
    href: "/academy",
    linkLabel: "Explore academy",
  },
] as const;

const productStages = [
  {
    stage: "Concept",
    detail: "Validating problem significance and real-world user constraints.",
  },
  {
    stage: "Research",
    detail: "Exploring technical feasibility across software, AI, and hardware.",
  },
  {
    stage: "In Development",
    detail: "Building clean prototypes and testing core product architecture.",
  },
  {
    stage: "Beta & Available",
    detail: "Opening tested platforms for guided real-world evaluation and release.",
  },
] as const;

const differentiators = [
  {
    title: "Problem-first engineering",
    description:
      "We clarify the actual business or user problem before selecting frameworks or writing code.",
  },
  {
    title: "Thoughtful architecture",
    description:
      "Systems are structured for clarity, type safety, and measured growth rather than short-lived patches.",
  },
  {
    title: "Transparent communication",
    description:
      "Honest timelines, clear scope trade-offs, and direct technical visibility throughout delivery.",
  },
  {
    title: "User-focused development",
    description:
      "Interfaces prioritize accessibility, clear hierarchy, and dependable everyday usability.",
  },
  {
    title: "Flexible collaboration",
    description:
      "We adapt cleanly to early-stage founders, technical teams, or organizations modernizing internal tools.",
  },
  {
    title: "Maintainable solutions",
    description:
      "Clean codebases, documentation, and automated checks make future handovers and iterations smooth.",
  },
  {
    title: "Continuous learning",
    description:
      "Active research in software, AI, and embedded systems informs practical engineering decisions.",
  },
  {
    title: "Responsible innovation",
    description:
      "Privacy-conscious handling of data, realistic capability claims, and dependable technical judgment.",
  },
] as const;

const academyPillars = [
  "Technical training",
  "Practical workshops",
  "Software development mentorship",
  "AI and ML learning",
  "IoT and embedded systems",
  "Project-based learning",
  "Final-year project guidance",
] as const;

export default function HomePage() {
  const publishedProducts = getPublishedProducts();
  const groupedTechnologies = getApprovedTechnologiesByCategory();
  const publishedArticles = getPublishedArticles();

  return (
    <>
      {/* Section 01 — Hero */}
      <HeroSection />

      {/* Section 02 — Company Introduction */}
      <Section surface="surface" spacing="lg" bordered>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow={`About ${siteConfig.shortName}`}
                title="Technology with Purpose."
              />
            </div>
            <div className="lg:col-span-7">
              <p className="text-lg leading-relaxed text-[var(--color-text-secondary)] sm:text-xl">
                We are an emerging technology company focused on software engineering,
                intelligent systems, and product innovation. We bring together thoughtful
                design, practical development, and continuous learning to solve real-world
                challenges.
              </p>
              <div className="mt-6">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-primary)] underline decoration-[var(--color-border-strong)] underline-offset-6 transition-colors hover:text-[var(--color-accent-cobalt)] hover:decoration-[var(--color-accent-cobalt)]"
                >
                  About Us
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-6 border-t border-[var(--color-border-subtle)] pt-12 md:grid-cols-3">
            {businessDivisions.map((division, idx) => (
              <RevealAnimation key={division.code} delay={idx * 0.05}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-6 sm:p-7">
                  <div>
                    <span className="font-mono text-xs text-[var(--color-text-muted)]">
                      {division.code}
                    </span>
                    <h3 className="mt-4 text-xl font-normal tracking-[-0.015em] text-[var(--color-text-primary)]">
                      {division.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {division.description}
                    </p>
                  </div>
                  <div className="mt-6">
                    <Link
                      href={division.href}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-accent-cobalt)]"
                    >
                      {division.linkLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </RevealAnimation>
            ))}
          </div>
        </Container>
      </Section>

      {/* Section 03 — Services */}
      <Section surface="canvas" spacing="lg" bordered>
        <Container>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Services"
              title="Technology Solutions Built Around Your Needs."
              description="Focused engineering capabilities across web, mobile, custom business software, applied AI, connected hardware, and cloud operations."
            />
            <Button
              href="/services"
              variant="secondary"
              size="md"
              className="self-start sm:self-auto"
            >
              All Services
            </Button>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <RevealAnimation key={service.id} delay={(index % 3) * 0.04}>
                <ServiceCard service={service} index={index} />
              </RevealAnimation>
            ))}
          </div>
        </Container>
      </Section>

      {/* Section 04 — Products and Innovation */}
      <Section surface="subtle" spacing="lg" bordered>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Products & Innovation"
                title="Building What's Next."
                description="Alongside our software development services, we explore and develop proprietary technology products focused on solving practical challenges through software, artificial intelligence, and connected systems."
              />
              <div className="mt-7">
                <Button href="/products" variant="secondary" size="md">
                  Explore Product Lab
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              {publishedProducts.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2">
                  {publishedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-7 sm:p-9">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border-subtle)] pb-4">
                    <span className="font-mono text-xs tracking-[0.12em] text-[var(--color-text-muted)] uppercase">
                      Internal R&amp;D Pipeline
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border-default)] bg-[var(--color-bg-canvas)] px-3 py-1 text-xs font-medium text-[var(--color-text-primary)]">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-amber)]"
                      />
                      Active Research
                    </span>
                  </div>

                  <p className="mt-5 text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
                    Our internal product lab is currently researching and prototyping
                    early concepts across applied AI, connected systems, and SaaS tooling.
                    We only publish product details once concepts pass internal validation
                    and are approved for public preview.
                  </p>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {productStages.map((item) => (
                      <div
                        key={item.stage}
                        className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-4"
                      >
                        <p className="text-sm font-medium text-[var(--color-text-primary)]">
                          {item.stage}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </Container>
      </Section>

      {/* Section 05 — Our Approach */}
      <ProcessSection />

      {/* Section 06 — Technology Expertise */}
      <Section surface="canvas" spacing="lg" bordered>
        <Container>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Technology Stack"
              title="Built with the Right Technologies."
              description="We select proven, well-supported technologies matched to your problem domain—across frontend, backend, mobile, data, applied AI, embedded IoT, and cloud delivery."
            />
            <Button
              href="/technologies"
              variant="secondary"
              size="md"
              className="self-start sm:self-auto"
            >
              View Technology Catalog
            </Button>
          </div>

          <div className="mt-12">
            <TechnologyGrid groupedTechnologies={groupedTechnologies} />
          </div>
        </Container>
      </Section>

      {/* Section 07 — Solutions */}
      <Section surface="surface" spacing="lg" bordered>
        <Container>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Domain Applications"
              title="Solving Real-World Challenges."
              description="Explore the operational domains and business scenarios where thoughtful custom software, AI integration, and connected hardware can create practical impact."
            />
            <Button
              href="/solutions"
              variant="secondary"
              size="md"
              className="self-start sm:self-auto"
            >
              Explore Solutions
            </Button>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-border-subtle)] sm:grid-cols-2 lg:grid-cols-3">
            {solutions.slice(0, 6).map((solution) => (
              <div
                key={solution.id}
                className="flex flex-col justify-between bg-[var(--color-bg-surface)] p-6 sm:p-7"
              >
                <div>
                  <span className="font-mono text-[11px] tracking-[0.12em] text-[var(--color-text-muted)] uppercase">
                    {solution.sector}
                  </span>
                  <h3 className="mt-3 text-lg font-medium tracking-[-0.015em] text-[var(--color-text-primary)]">
                    {solution.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {solution.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4">
                  <Link
                    href={`/services/${solution.relatedServiceSlug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-accent-cobalt)]"
                  >
                    Related capability
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Section 08 — Why Work With Us */}
      <Section surface="canvas" spacing="lg" bordered>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Engineering Principles"
                title={`Why Collaborate with ${siteConfig.shortName}.`}
                description="As an emerging technology company, our credibility rests on clarity of thought, engineering rigor, and honest execution—not inflated claims."
              />
            </div>

            <div className="lg:col-span-7">
              <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                {differentiators.map((item) => (
                  <div
                    key={item.title}
                    className="border-t border-[var(--color-border-subtle)] pt-4"
                  >
                    <h3 className="text-base font-medium text-[var(--color-text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Section 09 — Academy */}
      <Section surface="subtle" spacing="lg" bordered>
        <Container>
          <div className="grid items-center gap-10 rounded-3xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-5 sm:p-10 lg:grid-cols-12 lg:p-12">
            <div className="min-w-0 lg:col-span-7">
              <SectionHeading
                eyebrow="Academy & Mentorship"
                title="Learn. Build. Grow."
                description="We support aspiring developers and engineering learners through practical workshops, project-based learning, and honest technical mentorship."
              />
              <div className="mt-8">
                <Button href="/academy" variant="primary" size="lg">
                  Explore Learning Opportunities
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ul className="space-y-3 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-6">
                {academyPillars.map((pillar) => (
                  <li
                    key={pillar}
                    className="flex items-center gap-3 text-sm text-[var(--color-text-primary)]"
                  >
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent-cobalt-soft)] text-[var(--color-accent-cobalt)]">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* Section 10 — Insights (Automatically hidden when no articles are published) */}
      {publishedArticles.length > 0 ? (
        <Section surface="surface" spacing="lg" bordered>
          <Container>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Insights"
                title="Engineering Notes & Perspectives."
                description="Technical articles, architecture notes, and practical engineering resources from our team."
              />
              <Button href="/insights" variant="secondary" size="md">
                All Articles
              </Button>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {publishedArticles.slice(0, 3).map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {/* Section 11 — Final CTA */}
      <CTASection />
    </>
  );
}
