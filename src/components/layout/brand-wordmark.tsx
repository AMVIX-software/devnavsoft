import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site.config";
import { cn } from "@/lib/utils";

interface BrandWordmarkProps {
  className?: string;
  href?: string;
  priority?: boolean;
}

export function BrandWordmark({
  className,
  href = "/",
  priority = false,
}: BrandWordmarkProps) {
  const usesDefaultBrandLogo = siteConfig.shortName.trim().toLowerCase() === "devnavsoft";

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-[0.12em] text-[var(--color-text-primary)] transition-opacity hover:opacity-85",
        className
      )}
      aria-label={`${siteConfig.name} — Home`}
    >
      {usesDefaultBrandLogo ? (
        <Image
          src="/brand/devnavsoft-logo.png"
          alt={siteConfig.name}
          width={836}
          height={151}
          priority={priority}
          className="h-7 w-auto sm:h-8"
        />
      ) : (
        <>
          <span
            aria-hidden="true"
            className="inline-flex h-2.5 w-2.5 rounded-[3px] bg-[var(--color-text-primary)] ring-2 ring-[var(--color-accent-cobalt)]/25"
          />
          <span>{siteConfig.shortName}</span>
        </>
      )}
    </Link>
  );
}
