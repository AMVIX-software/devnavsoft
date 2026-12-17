import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { SectionHeading } from "@/components/common/section-heading";
import { Button } from "@/components/ui/button";
import { CTASection } from "@/components/common/cta-section";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = buildPageMetadata({
  title: "Academy & Mentorship",
  description: `${siteConfig.name} Academy offers practical technical training, software development mentorship, AI/ML foundations, IoT workshops, and ethical project guidance.`,
  path: "/academy",
  keywords: [
    "technical training",
    "software engineering mentorship",
    "practical workshops",
    "AI and ML learning",
    "IoT and embedded systems training",
  ],
});

const learningTracks = [
  {
    code: "01",
    title: "Web & Full-Stack Foundations",
    topics: [
      "HTML, CSS, and modern JavaScript fundamentals",
      "React component architecture and state management",
      "Next.js App Router and TypeScript practices",
      "Backend APIs, validation, and database modeling",
    ],
  },
  {
    code: "02",
    title: "Python, AI & Machine Learning",
    topics: [
      "Clean Python programming and data workflows",
      "Machine learning concepts and baseline evaluation",
      "Computer vision fundamentals with OpenCV",
      "Integrating AI APIs responsibly into applications",
    ],
  },
  {
    code: "03",
    title: "IoT & Embedded Systems",
    topics: [
      "Microcontroller basics with Arduino and ESP32",
      "Sensor interfacing and signal reading",
      "MQTT messaging and Raspberry Pi gateways",
      "Connecting hardware telemetry to web dashboards",
    ],
  },
] as const;

const mentorshipFormats = [
  {
    id: "workshops",
    title: "Practical Workshops",
    description:
      "Focused, hands-on technical sessions centered on building real small systems—covering code structure, debugging habits, and clean engineering workflows.",
  },
  {
    id: "mentorship",
    title: "Final-Year & Project Mentorship",
    description:
      "Guided architectural review, debugging assistance, and technical mentorship so students genuinely understand, build, and present their own engineering projects.",
  },
  {
    id: "portfolio",
    title: "Portfolio & Engineering Guidance",
    description:
      "Honest feedback on GitHub repositories, code quality, documentation, and practical problem-solving to help learners build real technical confidence.",
  },
] as const;

export default function AcademyPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Academy", path: "/academy" },
        ])}
      />

      <Section surface="grid" spacing="lg">
        <Container>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Academy" }]} />
          <div className="max-w-3xl">
            <p className="mb-4 font-mono text-xs tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
              {siteConfig.shortName} Academy
            </p>
            <h1 className="text-4xl leading-[1.08] font-normal tracking-[-0.03em] text-[var(--color-text-primary)] sm:text-5xl">
              Learn. Build. Grow.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[var(--color-text-secondary)]">
              Practical technical education, workshops, and project-based mentorship
              focused on genuine engineering understanding—bridging classroom concepts and
              real software, AI, and IoT development.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                href="/contact?type=training-and-mentorship"
                variant="primary"
                size="lg"
              >
                Enquire About Training
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="#tracks" variant="secondary" size="lg">
                Explore Learning Areas
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* Learning Tracks */}
      <Section id="tracks" surface="surface" spacing="lg" bordered>
        <Container>
          <SectionHeading
            eyebrow="Learning Areas"
            title="Focused on hands-on engineering skills."
            description="Programs emphasize writing real code, understanding system behavior, and solving practical engineering problems."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {learningTracks.map((track) => (
              <div
                key={track.code}
                className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-7"
              >
                <span className="font-mono text-xs text-[var(--color-accent-cobalt)]">
                  {track.code}
                </span>
                <h2 className="mt-3 text-xl font-normal tracking-[-0.015em] text-[var(--color-text-primary)]">
                  {track.title}
                </h2>
                <ul className="mt-5 space-y-3 border-t border-[var(--color-border-subtle)] pt-5">
                  {track.topics.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-2.5 text-sm text-[var(--color-text-secondary)]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-cobalt)]"
                        aria-hidden="true"
                      />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Mentorship & Workshops */}
      <Section surface="canvas" spacing="lg" bordered>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Format & Principles"
                title="Mentorship rooted in real comprehension."
                description="We guide learners to architect, code, test, and explain their own work—never promoting shortcuts or unauthentic project submissions."
              />
            </div>

            <div className="divide-y divide-[var(--color-border-subtle)] border-t border-b border-[var(--color-border-subtle)] lg:col-span-7">
              {mentorshipFormats.map((item) => (
                <div key={item.id} id={item.id} className="scroll-mt-24 py-6">
                  <h3 className="text-lg font-medium text-[var(--color-text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <CTASection
        eyebrow="Training Enquiry"
        title="Interested in a workshop or mentorship?"
        description="Reach out with your learning goals, institution workshop inquiry, or mentorship questions."
        primaryCtaLabel="Submit Training Enquiry"
        primaryCtaHref="/contact?type=training-and-mentorship"
      />
    </>
  );
}
