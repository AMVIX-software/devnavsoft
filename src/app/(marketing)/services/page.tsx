import type { Metadata } from "next";
import { services } from "@/data/services";
import { generalFaqs } from "@/data/faqs";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { SectionHeading } from "@/components/common/section-heading";
import { ServiceCard } from "@/components/services/service-card";
import { FAQSection } from "@/components/common/faq-section";
import { CTASection } from "@/components/common/cta-section";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = buildPageMetadata({
  title: "Software Engineering & Technology Services",
  description:
    "Explore web application development, mobile apps, custom software, AI and machine learning, IoT and embedded systems, SaaS engineering, UI/UX design, API integration, and cloud maintenance.",
  path: "/services",
  keywords: [
    "software development services",
    "web application development",
    "mobile app development",
    "custom software solutions",
    "AI development services",
    "IoT development services",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <Section surface="grid" spacing="lg">
        <Container>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Services" }]} />
          <div className="max-w-3xl">
            <p className="mb-4 font-mono text-xs tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
              Services
            </p>
            <h1 className="text-4xl leading-[1.08] font-normal tracking-[-0.03em] text-[var(--color-text-primary)] sm:text-5xl">
              Technology Solutions Built Around Your Needs.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[var(--color-text-secondary)]">
              From modern web and mobile platforms to custom business systems, applied AI
              integrations, and connected IoT prototypes—we build software designed for
              clarity, dependability, and long-term ownership.
            </p>
          </div>
        </Container>
      </Section>

      <Section surface="surface" spacing="lg" bordered>
        <Container>
          <SectionHeading
            eyebrow="Capabilities"
            title="Nine core engineering disciplines."
            description="Select any service below to explore problems addressed, deliverables, technologies, and our implementation approach."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={index}
                variant="detailed"
              />
            ))}
          </div>
        </Container>
      </Section>

      <Section surface="canvas" spacing="lg" bordered>
        <Container size="narrow">
          <FAQSection
            items={generalFaqs}
            title="Common Questions About Working Together"
          />
        </Container>
      </Section>

      <CTASection />
    </>
  );
}
