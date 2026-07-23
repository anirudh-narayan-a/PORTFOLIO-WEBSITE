import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export default function GlassCard({
  children,
  className,
  strong = false,
  gradient = false,
}: {
  children: ReactNode;
  className?: string;
  strong?: boolean;
  gradient?: boolean;
}) {
  if (gradient) {
    return (
      <div className={cn("border-gradient glass-card", "rounded-2xl", className)}>
        {children}
      </div>
    );
  }
  return (
    <div
      className={cn(
        strong ? "glass-strong" : "glass-card",
        "rounded-2xl",
        className
      )}
    >
      {children}
    </div>
  );
}
