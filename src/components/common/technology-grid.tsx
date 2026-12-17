import type { TechnologyCategory, TechnologyItem } from "@/types";
import { technologyCategories } from "@/data/technologies";

interface TechnologyGridProps {
  groupedTechnologies: Record<TechnologyCategory, TechnologyItem[]>;
  showDescriptions?: boolean;
}

export function TechnologyGrid({
  groupedTechnologies,
  showDescriptions = false,
}: TechnologyGridProps) {
  const nonEmptyCategories = technologyCategories.filter(
    (category) => (groupedTechnologies[category] ?? []).length > 0
  );

  return (
    <div className="divide-y divide-[var(--color-border-subtle)] border-t border-b border-[var(--color-border-subtle)]">
      {nonEmptyCategories.map((category) => {
        const items = groupedTechnologies[category] ?? [];

        return (
          <div
            key={category}
            className="grid gap-4 py-6 sm:grid-cols-12 sm:items-start sm:gap-8"
          >
            <div className="sm:col-span-4 lg:col-span-3">
              <h3 className="font-mono text-xs tracking-[0.12em] text-[var(--color-text-primary)] uppercase">
                {category}
              </h3>
            </div>

            <div className="sm:col-span-8 lg:col-span-9">
              {showDescriptions ? (
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((tech) => (
                    <div
                      key={tech.id}
                      className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-4"
                    >
                      <p className="text-sm font-medium text-[var(--color-text-primary)]">
                        {tech.name}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                        {tech.role}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {items.map((tech) => (
                    <span
                      key={tech.id}
                      className="inline-flex items-center rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--color-text-primary)]"
                    >
                      {tech.name}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
