import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "light"
  | "danger";

export type ButtonSize = "sm" | "md" | "lg";

type VariantClasses = Record<ButtonVariant, string>;
type SizeClasses = Record<ButtonSize, string>;

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold tracking-tight transition-all duration-200 ease-out outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-60";

const variants: VariantClasses = {
  primary:
    "bg-brand-600 text-white shadow-sm hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-md",
  secondary:
    "bg-brand-50 text-brand-700 shadow-sm hover:-translate-y-0.5 hover:bg-brand-100 dark:bg-brand-900/40 dark:text-brand-300 dark:hover:bg-brand-900/70",
  outline:
    "border border-border bg-surface text-foreground shadow-sm hover:-translate-y-0.5 hover:border-brand-300 hover:bg-surface-2 hover:text-brand-700 dark:hover:border-brand-800 dark:hover:text-brand-300",
  ghost:
    "text-muted hover:bg-surface-2 hover:text-foreground",
  /* White button for use on top of emerald surfaces (hero, newsletter, CTA). */
  light:
    "bg-white text-brand-700 shadow-sm hover:-translate-y-0.5 hover:bg-brand-50 hover:shadow-md",
  danger:
    "bg-red-600 text-white shadow-sm hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-md",
};

const sizes: SizeClasses = {
  sm: "h-9 gap-1.5 rounded-lg px-3.5 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 rounded-xl px-7 text-base",
};

export type ButtonClassesOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  /** Stretch the button to the width of its container. */
  block?: boolean;
};

/** Shared class builder so `<Button>` and `<Link>` look identical. */
export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
  block = false,
}: ButtonClassesOptions = {}): string {
  return cn(
    base,
    variants[variant],
    sizes[size],
    block && "w-full",
    className
  );
}

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  ButtonClassesOptions;

export function Button({
  variant = "primary",
  size = "md",
  block = false,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, size, block, className })}
      {...props}
    />
  );
}
