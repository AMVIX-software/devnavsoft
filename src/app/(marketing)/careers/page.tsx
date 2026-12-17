import type { Metadata } from "next";
import { Compass } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { getActiveCareerOpenings } from "@/data/careers";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { EmptyState } from "@/components/common/empty-state";
import { CTASection } from "@/components/common/cta-section";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = buildPageMetadata({
  title: "Careers",
  description: `Career opportunities and future collaboration updates at ${siteConfig.name}.`,
  path: "/careers",
});

export default function CareersPage() {
  const openings = getActiveCareerOpenings();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
        ])}
      />

      <Section surface="grid" spacing="lg">
        <Container>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Careers" }]} />
          <div className="max-w-3xl">
            <p className="mb-4 font-mono text-xs tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
              Careers
            </p>
            <h1 className="text-4xl leading-[1.08] font-normal tracking-[-0.03em] text-[var(--color-text-primary)] sm:text-5xl">
              Growing Thoughtfully.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[var(--color-text-secondary)]">
              As an emerging technology company, we publish roles only when genuine
              collaborative needs and structured mentorship capacity are in place.
            </p>
          </div>
        </Container>
      </Section>

      <Section surface="surface" spacing="lg" bordered>
        <Container>
          {openings.length > 0 ? (
            <div className="space-y-6">
              {openings.map((opening) => (
                <article
                  key={opening.id}
                  className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-7 sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs tracking-[0.1em] text-[var(--color-text-muted)] uppercase">
                        {opening.department} &middot; {opening.workMode} &middot;{" "}
                        {opening.employmentType}
                      </p>
                      <h2 className="mt-2 text-2xl font-normal text-[var(--color-text-primary)]">
                        {opening.title}
                      </h2>
                    </div>
                    <span className="rounded-full border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] px-3.5 py-1 text-xs font-medium text-[var(--color-text-secondary)]">
                      {opening.experience} &middot; {opening.location}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {opening.description}
                  </p>

                  {opening.requirements.length > 0 ? (
                    <ul className="mt-5 list-disc space-y-1.5 pl-5 text-sm text-[var(--color-text-secondary)]">
                      {opening.requirements.map((req) => (
                        <li key={req}>{req}</li>
                      ))}
                    </ul>
                  ) : null}

                  <p className="mt-5 border-t border-[var(--color-border-subtle)] pt-4 text-sm text-[var(--color-text-primary)]">
                    {opening.applicationInstructions}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState
              eyebrow="Open Roles"
              title="There are currently no open positions listed."
              description="We do not post placeholder vacancies. As new engineering, design, or research roles open, full details and application instructions will be published directly on this page."
              actionLabel="Explore Academy & Mentorship"
              actionHref="/academy"
              icon={<Compass className="h-5 w-5" aria-hidden="true" />}
            />
          )}
        </Container>
      </Section>

      <CTASection
        title="Interested in partnership or collaboration?"
        description="While formal hiring is paused, we welcome conversations around technical partnerships and project collaboration."
      />
    </>
  );
}
