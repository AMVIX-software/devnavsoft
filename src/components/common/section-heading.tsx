import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
  inverse?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as: HeadingTag = "h2",
  className,
  inverse = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}
    >
      {eyebrow ? (
        <p
          className={cn(
            "mb-3 inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase",
            inverse
              ? "text-[var(--color-text-inverse-muted)]"
              : "text-[var(--color-text-muted)]"
          )}
        >
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-accent-cobalt)]"
          />
          {eyebrow}
        </p>
      ) : null}

      <HeadingTag
        className={cn(
          "text-3xl leading-[1.12] font-normal tracking-[-0.025em] sm:text-4xl lg:text-[2.75rem]",
          inverse
            ? "text-[var(--color-text-inverse)]"
            : "text-[var(--color-text-primary)]"
        )}
      >
        {title}
      </HeadingTag>

      {description ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-[17px]",
            inverse
              ? "text-[var(--color-text-inverse-muted)]"
              : "text-[var(--color-text-secondary)]"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
