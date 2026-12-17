"use client";

import * as React from "react";
import { Plus, Minus } from "lucide-react";
import type { FAQItem } from "@/types";
import { cn } from "@/lib/utils";

interface FAQSectionProps {
  items: FAQItem[];
  title?: string;
}

export function FAQSection({
  items,
  title = "Frequently Asked Questions",
}: FAQSectionProps) {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  if (items.length === 0) return null;

  return (
    <div>
      <h2 className="text-2xl font-normal tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-3xl">
        {title}
      </h2>
      <div className="mt-8 divide-y divide-[var(--color-border-subtle)] border-t border-b border-[var(--color-border-subtle)]">
        {items.map((item, index) => {
          const isOpen = openIndex === index;
          const panelId = `faq-panel-${index}`;
          const buttonId = `faq-trigger-${index}`;

          return (
            <div key={item.question} className="py-5">
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-start justify-between gap-4 text-left text-base font-medium text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-accent-cobalt)] sm:text-[17px]"
                >
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--color-border-default)] text-[var(--color-text-secondary)]"
                  >
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                  </span>
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={cn(
                  "overflow-hidden transition-all duration-200",
                  isOpen ? "mt-3 max-h-96 opacity-100" : "max-h-0 opacity-0"
                )}
              >
                <p className="max-w-3xl text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
                  {item.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
