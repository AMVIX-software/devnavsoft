import type { Metadata } from "next";
import { Layers } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { getPublishedProducts } from "@/data/products";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { SectionHeading } from "@/components/common/section-heading";
import { ProductCard } from "@/components/products/product-card";
import { EmptyState } from "@/components/common/empty-state";
import { CTASection } from "@/components/common/cta-section";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = buildPageMetadata({
  title: "Products & Innovation",
  description: `Explore proprietary technology products and research initiatives under development at ${siteConfig.name}.`,
  path: "/products",
});

const lifecycleStages = [
  {
    status: "Concept",
    description:
      "Initial problem framing, feasibility study, and architectural exploration kept private during evaluation.",
  },
  {
    status: "Research",
    description:
      "Technical experimentation across data, AI models, hardware sensors, or core software workflows.",
  },
  {
    status: "In Development",
    description:
      "Active engineering of the platform, interface systems, and validation test suites.",
  },
  {
    status: "Beta",
    description:
      "Controlled early access with selected testers to refine usability and reliability.",
  },
  {
    status: "Available",
    description:
      "Publicly launched product with documented capabilities and support channels.",
  },
] as const;

export default function ProductsPage() {
  const publishedProducts = getPublishedProducts();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
        ])}
      />

      <Section surface="grid" spacing="lg">
        <Container>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Products" }]} />
          <div className="max-w-3xl">
            <p className="mb-4 font-mono text-xs tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
              Products &amp; Innovation
            </p>
            <h1 className="text-4xl leading-[1.08] font-normal tracking-[-0.03em] text-[var(--color-text-primary)] sm:text-5xl">
              Building What&apos;s Next.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[var(--color-text-secondary)]">
              Alongside client software engineering, {siteConfig.shortName} invests time
              into researching and prototyping proprietary technology products across
              software, applied artificial intelligence, and connected systems.
            </p>
          </div>
        </Container>
      </Section>

      <Section surface="surface" spacing="lg" bordered>
        <Container>
          {publishedProducts.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {publishedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <EmptyState
              eyebrow="Public Product Catalog"
              title="New proprietary products are currently in private research."
              description="We maintain strict confidentiality around early-stage product concepts until architecture, validation, and readiness milestones are met. Approved products will appear here as they reach public preview or beta."
              actionLabel="Inquire About Collaboration"
              actionHref="/contact?type=product-enquiry"
              icon={<Layers className="h-5 w-5" aria-hidden="true" />}
            />
          )}
        </Container>
      </Section>

      <Section surface="canvas" spacing="lg" bordered>
        <Container>
          <SectionHeading
            eyebrow="Product Lifecycle"
            title="How internal ideas mature responsibly."
            description="Every internal product moves through clear validation gates before public announcement."
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {lifecycleStages.map((item, idx) => (
              <div
                key={item.status}
                className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-5"
              >
                <span className="font-mono text-xs text-[var(--color-text-muted)]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 text-base font-medium text-[var(--color-text-primary)]">
                  {item.status}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <CTASection
        title="Exploring a product partnership or custom MVP?"
        description="We apply the same product-minded engineering rigor from our internal R&D lab to founder and business product builds."
      />
    </>
  );
}
