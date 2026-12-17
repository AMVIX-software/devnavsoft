import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { InsightArticle } from "@/types";
import { formatDate } from "@/lib/utils";

interface ArticleCardProps {
  article: InsightArticle;
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 transition-all duration-200 hover:border-[var(--color-border-strong)] hover:bg-[var(--color-bg-elevated)]">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--color-text-muted)]">
          <span className="font-mono tracking-[0.08em] uppercase">
            {article.category}
          </span>
          <span>{article.readingTime}</span>
        </div>

        <h3 className="mt-4 text-xl font-normal tracking-[-0.015em] text-[var(--color-text-primary)]">
          <Link
            href={`/insights/${article.slug}`}
            className="transition-colors group-hover:text-[var(--color-accent-cobalt)]"
          >
            {article.title}
          </Link>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
          {article.description}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[var(--color-border-subtle)] pt-4 text-xs text-[var(--color-text-muted)]">
        <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
        <Link
          href={`/insights/${article.slug}`}
          className="inline-flex items-center gap-1 font-medium text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-cobalt)]"
        >
          Read note
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
