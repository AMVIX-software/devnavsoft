import * as React from "react";
import { cn } from "@/lib/utils";

type SectionSurface = "canvas" | "surface" | "subtle" | "grid" | "dark";
type SectionSpacing = "sm" | "md" | "lg" | "none";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  surface?: SectionSurface;
  spacing?: SectionSpacing;
  bordered?: boolean;
}

const surfaceMap: Record<SectionSurface, string> = {
  canvas: "bg-[var(--color-bg-canvas)] text-[var(--color-text-primary)]",
  surface: "bg-[var(--color-bg-surface)] text-[var(--color-text-primary)]",
  subtle: "bg-[var(--color-bg-subtle)] text-[var(--color-text-primary)]",
  grid: "bg-architectural-grid text-[var(--color-text-primary)]",
  dark: "bg-[var(--color-bg-dark)] text-[var(--color-text-inverse)]",
};

const spacingMap: Record<SectionSpacing, string> = {
  none: "",
  sm: "py-14 sm:py-16",
  md: "py-16 sm:py-22 lg:py-26",
  lg: "py-20 sm:py-26 lg:py-32",
};

export function Section({
  surface = "canvas",
  spacing = "md",
  bordered = false,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        surfaceMap[surface],
        spacingMap[spacing],
        bordered && "border-t border-[var(--color-border-subtle)]",
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}
