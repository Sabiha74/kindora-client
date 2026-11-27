import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type BadgeVariant = "brand" | "soft" | "outline" | "neutral";

const variants: Record<BadgeVariant, string> = {
  brand:
    "border-brand-100 bg-brand-50 text-brand-700 dark:border-brand-900 dark:bg-brand-900/40 dark:text-brand-300",
  soft: "border-transparent bg-surface-2 text-muted",
  outline:
    "border-border bg-surface text-muted dark:bg-transparent",
  neutral:
    "border-transparent bg-foreground/5 text-foreground",
};

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant;
};

export function Badge({
  variant = "brand",
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
