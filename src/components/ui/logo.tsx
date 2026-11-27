import { cn } from "@/lib/cn";

/* -------------------------------------------------------------------------- */
/* Mark                                                                        */
/* -------------------------------------------------------------------------- */

type LogoMarkProps = {
  /** Tailwind text colour classes that drive the heart (uses currentColor). */
  className?: string;
  /** Colour of the leaf cut-out inside the heart. */
  leafColor?: string;
  size?: number | string;
};

/**
 * The Kindora symbol: a heart grown from two leaves.
 * Pure SVG — no image request, crisp at every size, theme aware.
 */
export function LogoMark({
  className,
  leafColor = "#ffffff",
  size,
  ...props
}: LogoMarkProps & React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
      {...props}
    >
      <path
        d="M20 35.5C20 35.5 3.5 25.6 3.5 15.4C3.5 9.7 8 5.5 13.1 5.5C16 5.5 18.7 7.1 20 9.5C21.3 7.1 24 5.5 26.9 5.5C32 5.5 36.5 9.7 36.5 15.4C36.5 25.6 20 35.5 20 35.5Z"
        fill="currentColor"
      />
      <path
        d="M12.5 26.5C12.5 20.7 17.2 16 23 16C23 21.8 18.3 26.5 12.5 26.5Z"
        fill={leafColor}
      />
      <path
        d="M13.8 25.2C16.2 22.8 18.9 20.1 21.4 17.8"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Wordmark                                                                    */
/* -------------------------------------------------------------------------- */

type LogoVariant = "dark" | "light";

type LogoProps = {
  className?: string;
  /** "dark" for light surfaces, "light" for dark / brand surfaces. */
  variant?: LogoVariant;
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: { mark: "h-7 w-7", text: "text-lg" },
  md: { mark: "h-9 w-9", text: "text-2xl" },
  lg: { mark: "h-11 w-11", text: "text-3xl" },
};

export function Logo({
  className,
  variant = "dark",
  showWordmark = true,
  size = "md",
}: LogoProps) {
  const isLight = variant === "light";
  const scale = sizes[size];

  return (
    <span
      className={cn(
        "inline-flex select-none items-center gap-2.5",
        isLight ? "text-white" : "text-foreground",
        className
      )}
    >
      <LogoMark
        className={cn(
          scale.mark,
          isLight ? "text-white" : "text-brand-600"
        )}
        leafColor={isLight ? "#047857" : "#ffffff"}
      />

      {showWordmark && (
        <span
          className={cn(
            "inline-flex items-start font-bold tracking-tight",
            scale.text
          )}
        >
          Kindora
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            focusable="false"
            className={cn(
              "ml-[0.1em] h-[0.42em] w-[0.42em] -translate-y-[0.62em]",
              isLight ? "text-brand-300" : "text-brand-500"
            )}
          >
            <path d="M4 20C4 11.5 9.5 6 19 6C19 15.5 13.5 21 4 20Z" />
          </svg>
        </span>
      )}
    </span>
  );
}
