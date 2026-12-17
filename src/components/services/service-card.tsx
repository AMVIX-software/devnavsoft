import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceItem } from "@/types";
import { ServiceIcon } from "@/components/services/service-icon";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  service: ServiceItem;
  index?: number;
  variant?: "editorial" | "detailed";
}

export function ServiceCard({ service, index, variant = "editorial" }: ServiceCardProps) {
  const displayIndex = index !== undefined ? String(index + 1).padStart(2, "0") : null;

  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group flex h-full flex-col justify-between rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 transition-all duration-200 hover:border-[var(--color-border-strong)] hover:bg-[var(--color-bg-elevated)] hover:shadow-[var(--shadow-sm)] sm:p-7"
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] text-[var(--color-text-primary)] transition-colors group-hover:border-[var(--color-accent-cobalt)]/30 group-hover:text-[var(--color-accent-cobalt)]">
            <ServiceIcon name={service.iconName} className="h-4.5 w-4.5" />
          </span>

          {displayIndex ? (
            <span className="font-mono text-xs text-[var(--color-text-muted)]">
              {displayIndex}
            </span>
          ) : null}
        </div>

        <h3 className="mt-5 text-lg font-medium tracking-[-0.015em] text-[var(--color-text-primary)]">
          {service.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
          {service.summary}
        </p>

        {variant === "detailed" ? (
          <ul className="mt-4 space-y-1.5 border-t border-[var(--color-border-subtle)] pt-4">
            {service.capabilities.slice(0, 4).map((capability) => (
              <li
                key={capability}
                className="flex items-start gap-2 text-xs text-[var(--color-text-muted)]"
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent-cobalt)]"
                />
                <span>{capability}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-text-primary)] transition-colors group-hover:text-[var(--color-accent-cobalt)]">
        <span>Explore service</span>
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
