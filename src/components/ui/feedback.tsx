import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { buttonClasses } from "@/components/ui/button";
import { AlertCircle, Inbox, Spinner } from "@/components/ui/icons";

/* -------------------------------------------------------------------------- */
/* Loading                                                                     */
/* -------------------------------------------------------------------------- */

export function PageLoader({ label = "Loading" }: { label?: string }) {
  return (
    <div
      role="status"
      className="flex flex-1 flex-col items-center justify-center gap-3 py-24 text-muted"
    >
      <Spinner className="h-7 w-7 animate-spin text-brand-600" />
      <p className="text-sm font-medium">{label}…</p>
    </div>
  );
}

/** Skeleton placeholder used while a grid of cards is loading. */
export function CardSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div
      aria-hidden="true"
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-card border border-border bg-surface shadow-card"
        >
          <div className="h-48 w-full animate-pulse bg-surface-2" />
          <div className="space-y-3 p-5">
            <div className="h-4 w-24 animate-pulse rounded-full bg-surface-2" />
            <div className="h-5 w-3/4 animate-pulse rounded-full bg-surface-2" />
            <div className="h-4 w-full animate-pulse rounded-full bg-surface-2" />
            <div className="h-4 w-2/3 animate-pulse rounded-full bg-surface-2" />
          </div>
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Empty & error states                                                        */
/* -------------------------------------------------------------------------- */

type StateProps = {
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  /** Runs a client-side action instead of navigating — e.g. "Try again". */
  actionOnClick?: () => void;
  children?: ReactNode;
  className?: string;
};

function StateShell({
  title,
  description,
  actionLabel,
  actionHref,
  actionOnClick,
  children,
  className,
  icon,
}: StateProps & { icon: ReactNode }) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-card border border-dashed border-border bg-surface px-6 py-16 text-center",
        className
      )}
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-600 dark:bg-brand-900/40 dark:text-brand-300">
        {icon}
      </span>

      <h2 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
        {title}
      </h2>

      {description && (
        <p className="mt-2 max-w-md text-sm text-muted">{description}</p>
      )}

      {children}

      {actionLabel && actionOnClick ? (
        <button
          type="button"
          onClick={actionOnClick}
          className={buttonClasses({ className: "mt-6" })}
        >
          {actionLabel}
        </button>
      ) : actionLabel && actionHref ? (
        <Link
          href={actionHref}
          className={buttonClasses({ className: "mt-6" })}
        >
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
}

export function EmptyState(props: StateProps) {
  return <StateShell {...props} icon={<Inbox size={26} />} />;
}

export function ErrorState(props: StateProps) {
  return (
    <StateShell
      {...props}
      className={cn(
        "border-red-200 bg-red-50/50 dark:border-red-900/60 dark:bg-red-950/20",
        props.className
      )}
      icon={
        <AlertCircle
          size={26}
          className="text-red-600 dark:text-red-400"
        />
      }
    />
  );
}
