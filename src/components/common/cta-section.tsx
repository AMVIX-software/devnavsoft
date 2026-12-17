import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";

interface CTASectionProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

export function CTASection({
  eyebrow = "Start a Conversation",
  title = "Let's Build Something Meaningful.",
  description = "Have a project, product idea, or business challenge? Let's explore how technology can help.",
  primaryCtaLabel = "Start a Conversation",
  primaryCtaHref = "/contact",
  secondaryCtaLabel,
  secondaryCtaHref,
}: CTASectionProps) {
  return (
    <Section surface="grid" spacing="lg" bordered>
      <Container>
        <div className="rounded-3xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-8 sm:p-12 lg:p-16">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-accent-amber)]"
                />
                {eyebrow}
              </p>
              <h2 className="text-3xl leading-[1.12] font-normal tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-4xl lg:text-[2.75rem]">
                {title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-[17px]">
                {description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button href={primaryCtaHref} variant="primary" size="lg">
                {primaryCtaLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              {secondaryCtaLabel && secondaryCtaHref ? (
                <Button href={secondaryCtaHref} variant="secondary" size="lg">
                  {secondaryCtaLabel}
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
