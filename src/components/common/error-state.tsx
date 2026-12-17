import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
  backHref?: string;
  backLabel?: string;
}

export function ErrorState({
  title = "Something went wrong",
  description = "An unexpected error occurred while loading this view. Please try again or return to the homepage.",
  onRetry,
  backHref = "/",
  backLabel = "Return Home",
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="mx-auto max-w-xl rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-8 sm:p-10"
    >
      <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-danger-soft)] text-[var(--color-danger)]">
        <AlertCircle className="h-5 w-5" aria-hidden="true" />
      </div>
      <h2 className="text-xl font-medium tracking-[-0.015em] text-[var(--color-text-primary)]">
        {title}
      </h2>
      <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
        {description}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        {onRetry ? (
          <Button type="button" onClick={onRetry} variant="primary">
            Try Again
          </Button>
        ) : null}
        <Button href={backHref} variant="secondary">
          {backLabel}
        </Button>
      </div>
    </div>
  );
}
