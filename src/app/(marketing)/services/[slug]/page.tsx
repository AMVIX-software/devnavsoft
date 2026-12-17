import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { getRelatedServices, getServiceBySlug, services } from "@/data/services";
import { buildBreadcrumbSchema, buildPageMetadata, buildServiceSchema } from "@/lib/seo";
import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { Button } from "@/components/ui/button";
import { ServiceIcon } from "@/components/services/service-icon";
import { ServiceCard } from "@/components/services/service-card";
import { FAQSection } from "@/components/common/faq-section";
import { CTASection } from "@/components/common/cta-section";
import { JsonLd } from "@/components/seo/json-ld";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return buildPageMetadata({
      title: "Service Not Found",
      description: "The requested service page could not be found.",
      path: `/services/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: service.seo.title,
    description: service.seo.description,
    path: `/services/${service.slug}`,
    keywords: service.seo.keywords,
  });
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const related = getRelatedServices(service.relatedSlugs);

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
          buildServiceSchema(service),
        ]}
      />

      {/* Service Hero */}
      <Section surface="grid" spacing="lg">
        <Container>
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: service.title },
            ]}
          />

          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] text-[var(--color-text-primary)]">
                <ServiceIcon name={service.iconName} className="h-5 w-5" />
              </span>
              <span className="font-mono text-xs tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
                {service.title}
              </span>
            </div>

            <h1 className="text-4xl leading-[1.08] font-normal tracking-[-0.03em] text-[var(--color-text-primary)] sm:text-5xl">
              {service.heroHeadline}
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-[var(--color-text-secondary)]">
              {service.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                variant="primary"
                size="lg"
              >
                Discuss {service.shortTitle}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/services" variant="secondary" size="lg">
                All Services
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* Overview & Problems Addressed */}
      <Section surface="surface" spacing="lg" bordered>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
                Overview
              </p>
              <h2 className="mt-3 text-2xl font-normal tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-3xl">
                Built for dependable real-world use.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--color-text-secondary)]">
                {service.overview}
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-6 sm:p-8 lg:col-span-6">
              <p className="font-mono text-xs tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
                Problems Addressed
              </p>
              <ul className="mt-5 space-y-3.5">
                {service.problemsAddressed.map((problem) => (
                  <li
                    key={problem}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[var(--color-text-secondary)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent-amber)]"
                    />
                    <span>{problem}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* Capabilities & Deliverables */}
      <Section surface="canvas" spacing="lg" bordered>
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-7 sm:p-9">
              <p className="font-mono text-xs tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
                Capabilities
              </p>
              <h2 className="mt-3 text-2xl font-normal tracking-[-0.02em] text-[var(--color-text-primary)]">
                What we can build together
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {service.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2.5 text-sm text-[var(--color-text-secondary)]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-cobalt)]"
                      aria-hidden="true"
                    />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-7 sm:p-9">
              <p className="font-mono text-xs tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
                Deliverables
              </p>
              <h2 className="mt-3 text-2xl font-normal tracking-[-0.02em] text-[var(--color-text-primary)]">
                What you receive
              </h2>
              <ul className="mt-6 space-y-3">
                {service.deliverables.map((deliverable) => (
                  <li
                    key={deliverable}
                    className="flex items-start gap-2.5 text-sm text-[var(--color-text-secondary)]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-cobalt)]"
                      aria-hidden="true"
                    />
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* Development Approach, Technologies & Use Cases */}
      <Section surface="surface" spacing="lg" bordered>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
                Development Approach
              </p>
              <h2 className="mt-3 text-2xl font-normal tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-3xl">
                How we engineer {service.shortTitle.toLowerCase()}
              </h2>

              <div className="mt-7 divide-y divide-[var(--color-border-subtle)] border-t border-b border-[var(--color-border-subtle)]">
                {service.approachHighlights.map((item, idx) => (
                  <div key={item.stage} className="grid gap-2 py-5 sm:grid-cols-12">
                    <span className="font-mono text-xs text-[var(--color-accent-cobalt)] sm:col-span-2">
                      0{idx + 1}
                    </span>
                    <h3 className="text-base font-medium text-[var(--color-text-primary)] sm:col-span-4">
                      {item.stage}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--color-text-secondary)] sm:col-span-6">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-8 lg:col-span-5">
              <div>
                <p className="font-mono text-xs tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
                  Relevant Technologies
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--color-border-default)] bg-[var(--color-bg-canvas)] px-3.5 py-1.5 text-xs font-medium text-[var(--color-text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-6">
                <p className="font-mono text-xs tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
                  Suitable Use Cases
                </p>
                <ul className="mt-4 space-y-2.5">
                  {service.useCases.map((useCase) => (
                    <li
                      key={useCase}
                      className="flex items-start gap-2.5 text-sm text-[var(--color-text-secondary)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-text-primary)]"
                      />
                      <span>{useCase}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* FAQs */}
      <Section surface="canvas" spacing="lg" bordered>
        <Container size="narrow">
          <FAQSection items={service.faqs} />
        </Container>
      </Section>

      {/* Related Services */}
      {related.length > 0 ? (
        <Section surface="surface" spacing="lg" bordered>
          <Container>
            <h2 className="text-2xl font-normal tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-3xl">
              Related Services
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((item) => (
                <ServiceCard key={item.id} service={item} />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <CTASection
        title={`Planning a ${service.shortTitle.toLowerCase()} initiative?`}
        description="Share your goals and technical context—we'll review what makes sense and suggest a realistic path forward."
        primaryCtaHref={`/contact?service=${encodeURIComponent(service.title)}`}
      />
    </>
  );
}
