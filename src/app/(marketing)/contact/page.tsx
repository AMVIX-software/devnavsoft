import type { Metadata } from "next";
import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { getServerEmailConfig } from "@/config/env.config";
import { hasConfiguredContactDetails, siteConfig } from "@/config/site.config";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { ContactForm } from "@/components/contact/contact-form";
import { JsonLd } from "@/components/seo/json-ld";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description: `Start a conversation with ${siteConfig.name} regarding software engineering, AI/ML solutions, IoT prototypes, or technical training.`,
  path: "/contact",
});

interface ContactPageProps {
  searchParams: Promise<{ type?: string; service?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { type, service } = await searchParams;
  const emailConfig = getServerEmailConfig();
  const isSubmissionReady =
    siteConfig.features.contactFormEnabled && emailConfig.configured;
  const hasContactInfo = hasConfiguredContactDetails();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <Section surface="grid" spacing="lg">
        <Container>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
          <div className="max-w-3xl">
            <p className="mb-4 font-mono text-xs tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
              Contact
            </p>
            <h1 className="text-4xl leading-[1.08] font-normal tracking-[-0.03em] text-[var(--color-text-primary)] sm:text-5xl">
              Let&apos;s Build Something Meaningful.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[var(--color-text-secondary)]">
              Have a project, product idea, or business challenge? Share your context and
              we&apos;ll explore how practical technology can help.
            </p>
          </div>
        </Container>
      </Section>

      <Section surface="canvas" spacing="lg" bordered>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ContactForm
                isSubmissionReady={isSubmissionReady}
                defaultEnquiryType={type}
                defaultService={service}
              />
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 sm:p-7">
                <p className="font-mono text-xs tracking-[0.12em] text-[var(--color-text-muted)] uppercase">
                  What Happens Next
                </p>
                <ol className="mt-5 space-y-4 text-sm text-[var(--color-text-secondary)]">
                  <li>
                    <strong className="block font-medium text-[var(--color-text-primary)]">
                      01. Initial Review
                    </strong>
                    We carefully read your project goals, technical context, and timeline.
                  </li>
                  <li>
                    <strong className="block font-medium text-[var(--color-text-primary)]">
                      02. Discovery Call
                    </strong>
                    We schedule a focused conversation to clarify workflows and
                    constraints.
                  </li>
                  <li>
                    <strong className="block font-medium text-[var(--color-text-primary)]">
                      03. Practical Proposal
                    </strong>
                    You receive a transparent scope, architecture outline, and realistic
                    plan.
                  </li>
                </ol>
              </div>

              {hasContactInfo ? (
                <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 sm:p-7">
                  <p className="font-mono text-xs tracking-[0.12em] text-[var(--color-text-muted)] uppercase">
                    Direct Channels
                  </p>
                  <ul className="mt-4 space-y-3 text-sm text-[var(--color-text-secondary)]">
                    {siteConfig.contact.email ? (
                      <li className="flex items-center gap-2.5">
                        <Mail
                          className="h-4 w-4 text-[var(--color-text-muted)]"
                          aria-hidden="true"
                        />
                        <a
                          href={`mailto:${siteConfig.contact.email}`}
                          className="hover:text-[var(--color-text-primary)]"
                        >
                          {siteConfig.contact.email}
                        </a>
                      </li>
                    ) : null}
                    {siteConfig.contact.phone ? (
                      <li className="flex items-center gap-2.5">
                        <Phone
                          className="h-4 w-4 text-[var(--color-text-muted)]"
                          aria-hidden="true"
                        />
                        <a
                          href={`tel:${siteConfig.contact.phone}`}
                          className="hover:text-[var(--color-text-primary)]"
                        >
                          {siteConfig.contact.phone}
                        </a>
                      </li>
                    ) : null}
                    {siteConfig.contact.whatsapp ? (
                      <li className="flex items-center gap-2.5">
                        <MessageSquare
                          className="h-4 w-4 text-[var(--color-text-muted)]"
                          aria-hidden="true"
                        />
                        <span>{siteConfig.contact.whatsapp}</span>
                      </li>
                    ) : null}
                    {siteConfig.contact.location ? (
                      <li className="flex items-start gap-2.5">
                        <MapPin
                          className="mt-0.5 h-4 w-4 text-[var(--color-text-muted)]"
                          aria-hidden="true"
                        />
                        <span>
                          {siteConfig.contact.location}
                          {siteConfig.contact.address
                            ? ` — ${siteConfig.contact.address}`
                            : ""}
                        </span>
                      </li>
                    ) : null}
                  </ul>
                </div>
              ) : null}
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
