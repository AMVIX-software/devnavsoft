import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { RevealAnimation } from "@/components/common/reveal-animation";

const engineeringStages = [
  {
    step: "01",
    title: "Discover",
    description:
      "Understand the core business problem, user workflows, technical constraints, and practical success criteria before proposing solutions.",
  },
  {
    step: "02",
    title: "Plan",
    description:
      "Define realistic milestones, system architecture, data models, and technology choices suited to long-term maintainability.",
  },
  {
    step: "03",
    title: "Design",
    description:
      "Shape clear information architecture, interactive prototypes, and accessible interface systems centered on human usability.",
  },
  {
    step: "04",
    title: "Develop",
    description:
      "Engineer modular, type-safe frontend, backend, AI, or embedded software with clean abstractions and version-controlled collaboration.",
  },
  {
    step: "05",
    title: "Validate",
    description:
      "Verify functionality, edge cases, responsive layouts, accessibility, security headers, and automated test coverage prior to release.",
  },
  {
    step: "06",
    title: "Launch and Improve",
    description:
      "Deploy cleanly to production environments, observe real-world usage, and iterate thoughtfully as requirements evolve.",
  },
] as const;

export function ProcessSection() {
  return (
    <Section surface="surface" spacing="lg" bordered>
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Our Approach"
                title="From Idea to Implementation."
                description="Structured engineering replaces guesswork. Every engagement follows a transparent six-stage lifecycle designed to keep quality high and surprises low."
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="divide-y divide-[var(--color-border-subtle)] border-t border-b border-[var(--color-border-subtle)]">
              {engineeringStages.map((stage, idx) => (
                <li key={stage.step}>
                  <RevealAnimation delay={idx * 0.04}>
                    <div className="grid gap-3 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                      <span className="font-mono text-xs tracking-[0.12em] text-[var(--color-accent-cobalt)] sm:col-span-2">
                        {stage.step}
                      </span>
                      <h3 className="text-lg font-medium tracking-[-0.015em] text-[var(--color-text-primary)] sm:col-span-4">
                        {stage.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[var(--color-text-secondary)] sm:col-span-6">
                        {stage.description}
                      </p>
                    </div>
                  </RevealAnimation>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </Section>
  );
}
