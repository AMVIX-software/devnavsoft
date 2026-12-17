import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product, ProductStatus } from "@/types";

const statusLabelMap: Record<ProductStatus, string> = {
  concept: "Concept",
  research: "Research",
  development: "In Development",
  beta: "Beta",
  available: "Available",
};

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 transition-all duration-200 hover:border-[var(--color-border-strong)] hover:bg-[var(--color-bg-elevated)] sm:p-8">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs tracking-[0.08em] text-[var(--color-text-muted)] uppercase">
            {product.category}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border-default)] bg-[var(--color-bg-canvas)] px-3 py-1 text-xs font-medium text-[var(--color-text-primary)]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-cobalt)]"
            />
            {statusLabelMap[product.status]}
          </span>
        </div>

        <h3 className="mt-5 text-2xl font-normal tracking-[-0.02em] text-[var(--color-text-primary)]">
          {product.name}
        </h3>
        <p className="mt-1.5 text-sm font-medium text-[var(--color-text-secondary)]">
          {product.tagline}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
          {product.description}
        </p>

        {product.features.length > 0 ? (
          <ul className="mt-5 space-y-1.5 border-t border-[var(--color-border-subtle)] pt-4">
            {product.features.slice(0, 4).map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-xs text-[var(--color-text-secondary)]"
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent-amber)]"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="mt-7 flex items-center justify-between gap-4 border-t border-[var(--color-border-subtle)] pt-5">
        <Link
          href={`/products/${product.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-accent-cobalt)]"
        >
          View product details
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
