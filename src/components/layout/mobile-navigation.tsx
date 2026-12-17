"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronDown, X } from "lucide-react";
import {
  headerCta,
  primaryNavItems,
  serviceDropdownItems,
} from "@/config/navigation.config";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
}

export function MobileNavigation({ isOpen, onClose, pathname }: MobileNavigationProps) {
  const [servicesExpanded, setServicesExpanded] = React.useState(false);
  const closeButtonRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="fixed inset-0 z-50 flex flex-col bg-[var(--color-bg-canvas)] lg:hidden"
    >
      <div className="flex h-18 items-center justify-between border-b border-[var(--color-border-subtle)] px-5 sm:px-8">
        <span className="font-mono text-xs tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
          Navigation
        </span>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-bg-stone)]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-5 py-6 sm:px-8" aria-label="Mobile">
        <ul className="space-y-1">
          {primaryNavItems.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            if (item.hasDropdown) {
              return (
                <li
                  key={item.href}
                  className="border-b border-[var(--color-border-subtle)] py-2"
                >
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={cn(
                        "py-2 text-lg font-normal text-[var(--color-text-primary)]",
                        isActive &&
                          "font-medium underline decoration-[1.5px] underline-offset-4"
                      )}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setServicesExpanded((prev) => !prev)}
                      aria-expanded={servicesExpanded}
                      aria-controls="mobile-services-submenu"
                      aria-label="Toggle services submenu"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-subtle)]"
                    >
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          servicesExpanded && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {servicesExpanded ? (
                    <ul
                      id="mobile-services-submenu"
                      className="mt-2 space-y-1 border-l border-[var(--color-border-default)] pl-4"
                    >
                      {serviceDropdownItems.map((subItem) => (
                        <li key={subItem.href}>
                          <Link
                            href={subItem.href}
                            onClick={onClose}
                            className="block rounded-lg py-2 text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
                          >
                            {subItem.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              );
            }

            return (
              <li
                key={item.href}
                className="border-b border-[var(--color-border-subtle)] py-2"
              >
                <Link
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "block py-2 text-lg font-normal text-[var(--color-text-primary)]",
                    isActive &&
                      "font-medium underline decoration-[1.5px] underline-offset-4"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-8">
          <Button
            href={headerCta.href}
            variant="primary"
            size="lg"
            className="w-full"
            onClick={onClose}
          >
            {headerCta.label}
          </Button>
        </div>
      </nav>
    </div>
  );
}
