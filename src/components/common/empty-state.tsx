import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  eyebrow?: string;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  icon?: ReactNode;
  className?: string;
}

export function EmptyState({
  eyebrow,
  title,
  description,
  actionLabel,
  actionHref,
  icon,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-8 sm:p-12",
        className
      )}
    >
      <div className="max-w-xl">
        {icon ? (
          <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] text-[var(--color-text-primary)]">
            {icon}
          </div>
        ) : null}
        {eyebrow ? (
          <p className="mb-2 font-mono text-xs tracking-[0.12em] text-[var(--color-text-muted)] uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h3 className="text-xl font-medium tracking-[-0.015em] text-[var(--color-text-primary)] sm:text-2xl">
          {title}
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
          {description}
        </p>
        {actionLabel && actionHref ? (
          <div className="mt-6">
            <Button href={actionHref} variant="secondary" size="md">
              {actionLabel}
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
