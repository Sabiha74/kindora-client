import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/ui/logo";
import { CheckCircle } from "@/components/ui/icons";

const HIGHLIGHTS = [
  "Create and share community events",
  "Join causes happening near you",
  "Keep every event you join in one place",
];

type AuthShellProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
};

/**
 * Shared two-column frame for the Login and Register routes so both screens
 * look and feel identical.
 */
export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: AuthShellProps) {
  return (
    <main className="flex flex-1 items-center justify-center bg-surface-2 px-4 py-12 sm:px-6">
      <div className="w-full max-w-4xl overflow-hidden rounded-2xl border border-border bg-surface shadow-card lg:grid lg:grid-cols-[1.05fr_1fr]">
        {/* ------------------------------------------------------------ */}
        {/* Brand panel                                                   */}
        {/* ------------------------------------------------------------ */}
        <div className="relative isolate hidden flex-col justify-between bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 p-9 lg:flex">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_15%_0%,rgba(255,255,255,0.20),transparent_65%)]"
          />

          <Link
            href="/"
            className="relative inline-block rounded-lg outline-none transition-opacity duration-200 hover:opacity-85"
          >
            <Logo variant="light" size="sm" />
          </Link>

          <div className="relative">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Small acts, big changes.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-100">
              Join a community of neighbours who show up for one another — one
              event at a time.
            </p>

            <ul className="mt-7 space-y-3.5">
              {HIGHLIGHTS.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 text-sm font-medium text-white/90"
                >
                  <CheckCircle
                    size={18}
                    className="mt-0.5 shrink-0 text-brand-200"
                  />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <p className="relative text-xs text-white/60">
            © 2026 Kindora — together we make a difference.
          </p>
        </div>

        {/* ------------------------------------------------------------ */}
        {/* Form panel                                                    */}
        {/* ------------------------------------------------------------ */}
        <div className="p-6 sm:p-9 lg:p-10">
          <Link
            href="/"
            className="inline-block rounded-lg outline-none transition-opacity duration-200 hover:opacity-80 lg:hidden"
          >
            <Logo size="sm" />
          </Link>

          <div className="mt-7 lg:mt-0">
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {title}
            </h1>
            <p className="mt-2 text-sm text-muted">{subtitle}</p>
          </div>

          <div className="mt-7">{children}</div>

          {footer && (
            <div className="mt-7 border-t border-border pt-5 text-center text-sm text-muted">
              {footer}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
