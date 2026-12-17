import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions (Draft)",
  description: `Reviewable draft Terms and Conditions for ${siteConfig.name}.`,
  path: "/terms-and-conditions",
  noIndex: true,
});

export default function TermsAndConditionsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Terms & Conditions", path: "/terms-and-conditions" },
        ])}
      />

      <Section surface="grid" spacing="md">
        <Container size="narrow">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]}
          />
          <p className="mb-3 font-mono text-xs tracking-[0.14em] text-[var(--color-accent-amber)] uppercase">
            Reviewable Draft — Pending Founder &amp; Legal Approval
          </p>
          <h1 className="text-4xl leading-[1.1] font-normal tracking-[-0.025em] text-[var(--color-text-primary)]">
            Terms &amp; Conditions
          </h1>
        </Container>
      </Section>

      <Section surface="surface" spacing="lg" bordered>
        <Container size="narrow">
          <div className="space-y-8 text-base leading-relaxed text-[var(--color-text-secondary)]">
            <div className="rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-bg-canvas)] p-5 text-sm">
              <strong className="text-[var(--color-text-primary)]">Draft Notice:</strong>{" "}
              This page contains a preliminary draft for review prior to publishing final
              legal entity details, governing law, and commercial terms for{" "}
              {siteConfig.name}.
            </div>

            <section>
              <h2 className="text-xl font-medium text-[var(--color-text-primary)]">
                1. Informational Use
              </h2>
              <p className="mt-3">
                The content presented on the {siteConfig.name} website provides general
                information about our software development services, research initiatives,
                and academy offerings. Nothing on this website constitutes a binding
                commercial offer until mutually agreed upon in writing.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-medium text-[var(--color-text-primary)]">
                2. Project Engagements
              </h2>
              <p className="mt-3">
                All software engineering, design, consulting, and training engagements are
                governed by separate written scopes of work or agreements specifying
                deliverables, timelines, intellectual property ownership, and fees.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-medium text-[var(--color-text-primary)]">
                3. Intellectual Property
              </h2>
              <p className="mt-3">
                Original copy, architectural layouts, and visual materials published on
                this site belong to {siteConfig.name} unless otherwise noted. You may not
                reproduce or redistribute site materials for commercial misrepresentation.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-medium text-[var(--color-text-primary)]">
                4. Updates to These Terms
              </h2>
              <p className="mt-3">
                These draft terms will be updated with finalized legal entity and
                jurisdiction information prior to full commercial launch.
              </p>
            </section>
          </div>
        </Container>
      </Section>
    </>
  );
}
