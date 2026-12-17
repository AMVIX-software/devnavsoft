import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";
import { getApprovedTechnologiesByCategory } from "@/data/technologies";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { TechnologyGrid } from "@/components/common/technology-grid";
import { CTASection } from "@/components/common/cta-section";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = buildPageMetadata({
  title: "Technologies",
  description: `Discover the verified frontend, backend, mobile, database, AI/ML, IoT, and cloud technologies used by ${siteConfig.name}.`,
  path: "/technologies",
});

export default function TechnologiesPage() {
  const groupedTechnologies = getApprovedTechnologiesByCategory();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Technologies", path: "/technologies" },
        ])}
      />

      <Section surface="grid" spacing="lg">
        <Container>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Technologies" }]} />
          <div className="max-w-3xl">
            <p className="mb-4 font-mono text-xs tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
              Technology Stack
            </p>
            <h1 className="text-4xl leading-[1.08] font-normal tracking-[-0.03em] text-[var(--color-text-primary)] sm:text-5xl">
              Built with the Right Technologies.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[var(--color-text-secondary)]">
              We choose tools for clarity, reliability, ecosystem longevity, and
              maintainability—never chasing trends at the expense of stability.
            </p>
          </div>
        </Container>
      </Section>

      <Section surface="surface" spacing="lg" bordered>
        <Container>
          <TechnologyGrid groupedTechnologies={groupedTechnologies} showDescriptions />
        </Container>
      </Section>

      <CTASection
        title="Need help choosing the right stack for your project?"
        description="We recommend pragmatic architectures tailored to your team's capacity, maintenance goals, and product roadmap."
      />
    </>
  );
}
