import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { solutions } from "@/data/solutions";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { CTASection } from "@/components/common/cta-section";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = buildPageMetadata({
  title: "Solutions",
  description: `Explore potential software, AI, and IoT solutions designed by ${siteConfig.name} for business operations, retail, education, healthcare administration, startups, smart devices, and workflow automation.`,
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Solutions", path: "/solutions" },
        ])}
      />

      <Section surface="grid" spacing="lg">
        <Container>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Solutions" }]} />
          <div className="max-w-3xl">
            <p className="mb-4 font-mono text-xs tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
              Solutions
            </p>
            <h1 className="text-4xl leading-[1.08] font-normal tracking-[-0.03em] text-[var(--color-text-primary)] sm:text-5xl">
              Solving Real-World Challenges.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[var(--color-text-secondary)]">
              Every domain has distinct operational constraints. Below are practical ways
              we apply custom software, applied AI, and connected hardware across key
              sectors—tailored to each organization&apos;s actual workflow.
            </p>
          </div>
        </Container>
      </Section>

      <Section surface="surface" spacing="lg" bordered>
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {solutions.map((solution, idx) => (
              <article
                key={solution.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-7 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs tracking-[0.12em] text-[var(--color-text-muted)] uppercase">
                      {solution.sector}
                    </span>
                    <span className="font-mono text-xs text-[var(--color-text-muted)]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h2 className="mt-4 text-2xl font-normal tracking-[-0.02em] text-[var(--color-text-primary)]">
                    {solution.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {solution.summary}
                  </p>

                  <div className="mt-6 border-t border-[var(--color-border-subtle)] pt-5">
                    <p className="font-mono text-[11px] tracking-[0.1em] text-[var(--color-text-muted)] uppercase">
                      Potential Capabilities
                    </p>
                    <ul className="mt-3 space-y-2">
                      {solution.potentialCapabilities.map((cap) => (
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
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-[var(--color-border-subtle)] pt-5">
                  <Link
                    href={`/services/${solution.relatedServiceSlug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-accent-cobalt)]"
                  >
                    Explore related service
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contact"
                    className="text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text-primary)]"
                  >
                    Discuss use case
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <CTASection
        title="Have a domain challenge not listed here?"
        description="Tell us about your current workflow and bottlenecks—we focus on understanding the problem first."
      />
    </>
  );
}
