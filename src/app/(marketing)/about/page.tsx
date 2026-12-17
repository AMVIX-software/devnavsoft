import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { SectionHeading } from "@/components/common/section-heading";
import { CTASection } from "@/components/common/cta-section";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description: `Learn about ${siteConfig.name}—our mission, vision, engineering philosophy, business divisions, and commitment to purposeful software and technical education.`,
  path: "/about",
});

const values = [
  {
    name: "Integrity",
    description:
      "We communicate honestly about project feasibility, timelines, technical risks, and what software can realistically deliver.",
  },
  {
    name: "Quality",
    description:
      "Clean architecture, readable code, accessibility, and careful verification are treated as baseline standards, not optional extras.",
  },
  {
    name: "Innovation",
    description:
      "We explore emerging technologies—including applied AI and connected hardware—where they genuinely solve human and operational problems.",
  },
  {
    name: "Collaboration",
    description:
      "Great software is built through steady dialogue between engineers, designers, stakeholders, and the people who use the tools daily.",
  },
  {
    name: "Continuous Learning",
    description:
      "Technology evolves constantly. We stay curious through research, experimentation, and sharing practical knowledge through mentorship.",
  },
  {
    name: "Responsibility",
    description:
      "We build with respect for user privacy, maintainable code ownership, and thoughtful long-term environmental and social impact.",
  },
] as const;

const philosophyPoints = [
  {
    title: "Understand Before Building",
    description:
      "Technical elegance means little if the wrong problem is solved. We start by clarifying workflows, user friction, and business constraints.",
  },
  {
    title: "Keep Architecture Grounded",
    description:
      "We favor clear, maintainable patterns over unnecessary complexity, ensuring systems remain approachable as teams and products evolve.",
  },
  {
    title: "Ship, Measure, Refine",
    description:
      "Incremental releases and honest feedback loops let teams validate real assumptions early rather than speculating in isolation.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      {/* Hero */}
      <Section surface="grid" spacing="lg">
        <Container>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About" }]} />
          <div className="max-w-3xl">
            <p className="mb-4 font-mono text-xs tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
              About {siteConfig.name}
            </p>
            <h1 className="text-4xl leading-[1.08] font-normal tracking-[-0.03em] text-[var(--color-text-primary)] sm:text-5xl">
              An emerging technology company built on engineering clarity.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[var(--color-text-secondary)]">
              {siteConfig.name} brings together software engineering services, exploratory
              product research, and practical technical education to turn meaningful ideas
              into dependable technology.
            </p>
          </div>
        </Container>
      </Section>

      {/* Our Story & Purpose */}
      <Section surface="surface" spacing="lg" bordered>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Our Story & Purpose"
                title="Why we started building."
              />
            </div>
            <div className="space-y-5 text-base leading-relaxed text-[var(--color-text-secondary)] lg:col-span-7">
              <p>
                {siteConfig.name} was founded as an independent, emerging technology
                studio with a straightforward conviction: thoughtful software engineering
                should be accessible, transparent, and grounded in real-world usefulness.
              </p>
              <p>
                Many organizations—especially growing businesses, founders, and domain
                teams—struggle to bridge the gap between an ambitious idea and a clean,
                maintainable technical implementation. Simultaneously, aspiring engineers
                often learn theory disconnected from how modern web, AI, and embedded
                systems are actually built.
              </p>
              <p>
                We structured our work around three connected pillars—Client Software
                Services, Proprietary Product Research, and Practical Academy
                Mentorship—so real-world engineering, forward-looking experimentation, and
                hands-on teaching continually strengthen one another.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Mission & Vision */}
      <Section surface="canvas" spacing="lg" bordered>
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-8 sm:p-10">
              <p className="font-mono text-xs tracking-[0.14em] text-[var(--color-accent-cobalt)] uppercase">
                Mission
              </p>
              <h2 className="mt-4 text-2xl leading-snug font-normal tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-3xl">
                To create meaningful, reliable, and accessible technology solutions that
                address real-world challenges.
              </h2>
            </div>

            <div className="rounded-3xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-8 sm:p-10">
              <p className="font-mono text-xs tracking-[0.14em] text-[var(--color-accent-amber)] uppercase">
                Vision
              </p>
              <h2 className="mt-4 text-2xl leading-snug font-normal tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-3xl">
                To grow into a trusted technology company that brings together software
                engineering, intelligent products, and practical technical education.
              </h2>
            </div>
          </div>
        </Container>
      </Section>

      {/* Values */}
      <Section surface="surface" spacing="lg" bordered>
        <Container>
          <SectionHeading
            eyebrow="Core Values"
            title="Principles that guide every decision."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, idx) => (
              <div
                key={value.name}
                className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-6"
              >
                <span className="font-mono text-xs text-[var(--color-text-muted)]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 text-lg font-medium text-[var(--color-text-primary)]">
                  {value.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Engineering Philosophy & Collaboration */}
      <Section surface="canvas" spacing="lg" bordered>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Engineering Philosophy"
                title="Calm, disciplined technical execution."
                description="Whether delivering client software, researching new product concepts, or mentoring learners, we hold the same commitment to clarity and craft."
              />
            </div>

            <div className="divide-y divide-[var(--color-border-subtle)] border-t border-b border-[var(--color-border-subtle)] lg:col-span-7">
              {philosophyPoints.map((point) => (
                <div key={point.title} className="py-6">
                  <h3 className="text-lg font-medium text-[var(--color-text-primary)]">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <CTASection
        title="Interested in working or learning with us?"
        description="Reach out to discuss a software project, explore a technical collaboration, or ask about our academy workshops."
      />
    </>
  );
}
