import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { footerNavigation } from "@/config/navigation.config";
import {
  getActiveSocialLinks,
  hasConfiguredContactDetails,
  siteConfig,
} from "@/config/site.config";
import { BrandWordmark } from "@/components/layout/brand-wordmark";
import { Container } from "@/components/common/container";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const activeSocials = getActiveSocialLinks();
  const hasContactDetails = hasConfiguredContactDetails();

  return (
    <footer className="border-t border-[var(--color-border-default)] bg-[var(--color-bg-subtle)] text-[var(--color-text-primary)]">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <BrandWordmark />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {siteConfig.description}
            </p>
            <p className="mt-4 font-mono text-xs tracking-[0.06em] text-[var(--color-text-muted)]">
              {siteConfig.tagline}
            </p>

            {hasContactDetails ? (
              <div className="mt-6 space-y-1.5 text-sm text-[var(--color-text-secondary)]">
                {siteConfig.contact.email ? (
                  <p>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="transition-colors hover:text-[var(--color-text-primary)]"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </p>
                ) : null}
                {siteConfig.contact.phone ? (
                  <p>
                    <a
                      href={`tel:${siteConfig.contact.phone}`}
                      className="transition-colors hover:text-[var(--color-text-primary)]"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </p>
                ) : null}
                {siteConfig.contact.location ? (
                  <p>{siteConfig.contact.location}</p>
                ) : null}
                {siteConfig.contact.address ? (
                  <p className="text-xs text-[var(--color-text-muted)]">
                    {siteConfig.contact.address}
                  </p>
                ) : null}
              </div>
            ) : null}

            {activeSocials.length > 0 ? (
              <div className="mt-6 flex flex-wrap gap-3">
                {activeSocials.map((social) => (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-text-primary)] hover:text-[var(--color-text-primary)]"
                  >
                    {social.label}
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          {/* Navigation Columns */}
          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h2 className="font-mono text-xs tracking-[0.12em] text-[var(--color-text-muted)] uppercase">
                Services
              </h2>
              <ul className="mt-4 space-y-2.5">
                {footerNavigation.services.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-xs tracking-[0.12em] text-[var(--color-text-muted)] uppercase">
                Company
              </h2>
              <ul className="mt-4 space-y-2.5">
                {footerNavigation.company.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-xs tracking-[0.12em] text-[var(--color-text-muted)] uppercase">
                Academy &amp; Legal
              </h2>
              <ul className="mt-4 space-y-2.5">
                {footerNavigation.academy.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                {footerNavigation.legal.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[var(--color-border-default)] pt-8 text-xs text-[var(--color-text-muted)] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[var(--color-text-primary)]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:text-[var(--color-text-primary)]"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
