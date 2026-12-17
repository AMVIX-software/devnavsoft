import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/common/container";
import { HeroArchitectureVisual } from "@/components/home/hero-architecture-visual";
import { siteConfig } from "@/config/site.config";

export function HeroSection() {
  return (
    <section className="bg-architectural-grid relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column — Directly aligned with visual reference */}
          <div className="min-w-0 lg:col-span-6">
            <p className="mb-5 inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-accent-cobalt)]"
              />
              {siteConfig.tagline}
            </p>

            <h1 className="max-w-[14ch] text-[2.125rem] leading-[1.08] font-normal tracking-[-0.03em] text-[var(--color-text-primary)] sm:text-[3.25rem] lg:text-[3.75rem]">
              Engineering Ideas into Digital Reality.
            </h1>

            <p className="mt-6 max-w-[46ch] text-base leading-[1.65] text-[var(--color-text-secondary)] sm:text-[17px]">
              We design and develop reliable software, intelligent applications, and
              connected digital solutions that help businesses turn ideas into meaningful
              technology.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Button href="/contact" variant="primary" size="lg">
                Discuss Your Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/services" variant="secondary" size="lg">
                Explore Our Services
              </Button>
            </div>
          </div>

          {/* Right Tactile Architectural Composition */}
          <div className="min-w-0 lg:col-span-6">
            <HeroArchitectureVisual />
          </div>
        </div>
      </Container>
    </section>
  );
}
