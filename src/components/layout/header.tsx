"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu } from "lucide-react";
import {
  headerCta,
  primaryNavItems,
  serviceDropdownItems,
} from "@/config/navigation.config";
import { BrandWordmark } from "@/components/layout/brand-wordmark";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/common/container";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [dropdownPath, setDropdownPath] = React.useState<string | null>(null);
  const [mobilePath, setMobilePath] = React.useState<string | null>(null);

  const dropdownOpen = dropdownPath === pathname;
  const mobileOpen = mobilePath === pathname;

  const setDropdownOpen = React.useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      setDropdownPath((prevPath) => {
        const current = prevPath === pathname;
        const resolved = typeof next === "function" ? next(current) : next;
        return resolved ? pathname : null;
      });
    },
    [pathname]
  );

  const setMobileOpen = React.useCallback(
    (next: boolean) => {
      setMobilePath(next ? pathname : null);
    },
    [pathname]
  );

  const dropdownRef = React.useRef<HTMLLIElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const closeTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverOpenedAtRef = React.useRef<number>(0);

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (!dropdownOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [dropdownOpen, setDropdownOpen]);

  const openDropdown = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    if (dropdownPath !== pathname) {
      hoverOpenedAtRef.current = Date.now();
    }
    setDropdownOpen(true);
  };

  const handleToggleClick = () => {
    // If hover just opened the menu right before this click, keep it open.
    if (Date.now() - hoverOpenedAtRef.current < 350) {
      hoverOpenedAtRef.current = 0;
      setDropdownOpen(true);
      return;
    }
    setDropdownOpen((prev) => !prev);
  };

  const scheduleCloseDropdown = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 140);
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 transition-colors duration-200",
          scrolled
            ? "border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-header-scrolled)] backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <Container className="flex h-18 items-center justify-between gap-6">
          <BrandWordmark priority />

          <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
            <ul className="flex items-center gap-6">
              {primaryNavItems.map((item) => {
                const isActive =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

                if (item.hasDropdown) {
                  return (
                    <li
                      key={item.href}
                      ref={dropdownRef}
                      className="relative"
                      onMouseEnter={openDropdown}
                      onMouseLeave={scheduleCloseDropdown}
                    >
                      <div className="inline-flex items-center gap-1">
                        <Link
                          href={item.href}
                          className={cn(
                            "text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]",
                            isActive &&
                              "font-medium text-[var(--color-text-primary)] underline decoration-[1.5px] underline-offset-8"
                          )}
                        >
                          {item.label}
                        </Link>
                        <button
                          ref={triggerRef}
                          type="button"
                          aria-expanded={dropdownOpen}
                          aria-haspopup="true"
                          aria-controls="services-desktop-dropdown"
                          aria-label="Toggle Services menu"
                          onClick={handleToggleClick}
                          className="inline-flex h-6 w-6 items-center justify-center rounded-md text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-bg-subtle)] hover:text-[var(--color-text-primary)]"
                        >
                          <ChevronDown
                            className={cn(
                              "h-3.5 w-3.5 transition-transform duration-150",
                              dropdownOpen && "rotate-180"
                            )}
                            aria-hidden="true"
                          />
                        </button>
                      </div>

                      {dropdownOpen ? (
                        <div
                          id="services-desktop-dropdown"
                          onMouseEnter={openDropdown}
                          onMouseLeave={scheduleCloseDropdown}
                          className="absolute top-full left-1/2 mt-3 w-[38rem] -translate-x-1/2 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-elevated)] p-5 shadow-[var(--shadow-tactile)]"
                        >
                          <div className="mb-3 flex items-center justify-between border-b border-[var(--color-border-subtle)] pb-3">
                            <span className="font-mono text-[11px] tracking-[0.12em] text-[var(--color-text-muted)] uppercase">
                              Engineering Services
                            </span>
                            <Link
                              href="/services"
                              onClick={() => setDropdownOpen(false)}
                              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-text-primary)] hover:text-[var(--color-accent-cobalt)]"
                            >
                              View all services
                              <ArrowRight className="h-3 w-3" aria-hidden="true" />
                            </Link>
                          </div>

                          <div className="grid grid-cols-2 gap-1.5">
                            {serviceDropdownItems.map((subItem) => {
                              const isSubActive = pathname === subItem.href;
                              return (
                                <Link
                                  key={subItem.href}
                                  href={subItem.href}
                                  onClick={() => setDropdownOpen(false)}
                                  className={cn(
                                    "group rounded-xl p-2.5 transition-colors hover:bg-[var(--color-bg-canvas)]",
                                    isSubActive && "bg-[var(--color-bg-canvas)]"
                                  )}
                                >
                                  <p className="text-sm font-medium text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-cobalt)]">
                                    {subItem.label}
                                  </p>
                                  <p className="mt-0.5 line-clamp-1 text-xs text-[var(--color-text-muted)]">
                                    {subItem.description}
                                  </p>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      ) : null}
                    </li>
                  );
                }

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]",
                        isActive &&
                          "font-medium text-[var(--color-text-primary)] underline decoration-[1.5px] underline-offset-8"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Button href={headerCta.href} variant="primary" size="sm">
              {headerCta.label}
            </Button>
          </nav>

          <div className="flex items-center gap-3 lg:hidden">
            <Button
              href={headerCta.href}
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex"
            >
              {headerCta.label}
            </Button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-bg-stone)]"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
