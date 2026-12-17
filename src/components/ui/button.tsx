import * as React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-normal text-center sm:whitespace-nowrap rounded-full text-sm font-medium transition-all duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--color-accent-cobalt)] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--color-accent-primary)] text-[var(--color-text-inverse)] hover:bg-[var(--color-accent-primary-hover)] shadow-[var(--shadow-xs)] hover:-translate-y-0.5 active:translate-y-0",
        secondary:
          "border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)] text-[var(--color-text-primary)] hover:bg-[var(--color-bg-stone)] hover:border-[var(--color-text-primary)]",
        ghost: "text-[var(--color-text-primary)] hover:bg-[var(--color-bg-subtle)]",
        inverse:
          "bg-[var(--color-text-inverse)] text-[var(--color-text-primary)] hover:bg-[var(--color-bg-stone)]",
      },
      size: {
        sm: "px-4 py-2 text-xs tracking-[0.01em]",
        md: "px-6 py-3 text-sm",
        lg: "px-7 py-3.5 text-[15px]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  href?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, href, children, ...props }, ref) => {
    if (href) {
      return (
        <Link href={href} className={cn(buttonVariants({ variant, size, className }))}>
          {children}
        </Link>
      );
    }

    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
