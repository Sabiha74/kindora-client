import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/** Shared surface styling for every elevated block on the site. */
export const cardClasses =
  "rounded-card border border-border bg-surface shadow-card";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn(cardClasses, className)} {...props} />;
}
