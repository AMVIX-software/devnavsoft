import * as React from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: "div" | "section" | "article";
  size?: "default" | "narrow" | "wide";
}

export function Container({
  as: Component = "div",
  size = "default",
  className,
  children,
  ...props
}: ContainerProps) {
  const maxWidthClass =
    size === "narrow" ? "max-w-4xl" : size === "wide" ? "max-w-[84rem]" : "max-w-[78rem]";

  return (
    <Component
      className={cn("mx-auto w-full px-5 sm:px-8 lg:px-10", maxWidthClass, className)}
      {...props}
    >
      {children}
    </Component>
  );
}
