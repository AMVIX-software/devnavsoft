import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy (Draft)",
  description: `Reviewable draft Privacy Policy for ${siteConfig.name}.`,
  path: "/privacy-policy",
  noIndex: true,
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />

      <Section surface="grid" spacing="md">
        <Container size="narrow">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
          />
          <p className="mb-3 font-mono text-xs tracking-[0.14em] text-[var(--color-accent-amber)] uppercase">
            Reviewable Draft — Pending Founder &amp; Legal Approval
          </p>
          <h1 className="text-4xl leading-[1.1] font-normal tracking-[-0.025em] text-[var(--color-text-primary)]">
            Privacy Policy
          </h1>
        </Container>
      </Section>

      <Section surface="surface" spacing="lg" bordered>
        <Container size="narrow">
          <div className="space-y-8 text-base leading-relaxed text-[var(--color-text-secondary)]">
            <div className="rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-bg-canvas)] p-5 text-sm">
              <strong className="text-[var(--color-text-primary)]">Draft Notice:</strong>{" "}
              This document is a structured placeholder draft prepared for review before
              formal legal registration details, jurisdiction, and contact addresses are
              finalized for {siteConfig.name}.
            </div>

            <section>
              <h2 className="text-xl font-medium text-[var(--color-text-primary)]">
                1. Information We Collect
              </h2>
              <p className="mt-3">
                When you voluntarily submit a project or training enquiry through our
                website, {siteConfig.name} collects only the information you provide in
                the enquiry form (such as your name, email address, optional phone number
                or company name, and project description).
              </p>
            </section>

            <section>
              <h2 className="text-xl font-medium text-[var(--color-text-primary)]">
                2. How We Use Submitted Information
              </h2>
              <p className="mt-3">
                Submitted details are used solely to review and respond to your enquiry,
                discuss potential collaboration or mentorship, and maintain relevant
                communication records. We do not sell personal contact information to
                third parties.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-medium text-[var(--color-text-primary)]">
                3. Analytics &amp; Cookies
              </h2>
              <p className="mt-3">
                Non-essential analytics and advertising trackers are disabled by default.
                If optional privacy-focused analytics are enabled in the future, this
                policy will be updated accordingly prior to activation.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-medium text-[var(--color-text-primary)]">
                4. Data Retention &amp; Contact
              </h2>
              <p className="mt-3">
                Enquiry data is retained only as long as reasonably necessary to respond
                to your request or as required by applicable law.
                {siteConfig.contact.email
                  ? ` Questions regarding privacy may be sent to ${siteConfig.contact.email}.`
                  : " Official privacy contact details will be published here once finalized."}
              </p>
            </section>
          </div>
        </Container>
      </Section>
    </>
  );
}
