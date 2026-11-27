import Link from "next/link";
import { cn } from "@/lib/cn";
import { formatEventDate, type EventItem } from "@/lib/events";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { ArrowRight, Calendar, Leaf, MapPin } from "@/components/ui/icons";

type EventCardProps = {
  event: EventItem;
  /** Rendered in the card footer instead of the default action. */
  footer?: React.ReactNode;
  actionLabel?: string;
  className?: string;
};

/**
 * The single event card used by Home, Upcoming Events, Joined Events and
 * Manage Events so every listing looks and behaves the same.
 */
export function EventCard({
  event,
  footer,
  actionLabel = "View Event",
  className,
}: EventCardProps) {
  const href = `/events/${event._id}`;

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface shadow-card transition-all duration-300 ease-out hover:-translate-y-1 hover:border-brand-200 hover:shadow-card-hover dark:hover:border-brand-900",
        className
      )}
    >
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block h-48 w-full overflow-hidden bg-surface-2"
      >
        {/* Branded layer that shows through if the thumbnail is missing or the
            URL is not a real image, so the card never renders broken. */}
        <span className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brand-50 to-brand-100 text-brand-500 dark:from-brand-900/40 dark:to-brand-950">
          <Leaf size={34} />
        </span>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={event.thumbnail}
          alt=""
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.visibility = "hidden";
          }}
          className="relative h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Soft vignette that fades in on hover for depth. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-950/50 via-brand-950/5 to-transparent opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"
        />

        <span className="absolute left-3 top-3">
          <Badge className="bg-white/95 text-brand-700 shadow-sm backdrop-blur dark:bg-black/70 dark:text-brand-300">
            {event.eventType}
          </Badge>
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold leading-snug tracking-tight text-foreground">
          <Link
            href={href}
            className="transition-colors duration-200 hover:text-brand-700 dark:hover:text-brand-300"
          >
            {event.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
          {event.description}
        </p>

        <ul className="mt-4 space-y-2 text-sm text-muted">
          <li className="flex items-start gap-2.5">
            <MapPin size={16} className="mt-0.5 shrink-0 text-brand-600" />
            <span className="line-clamp-1">{event.location}</span>
          </li>
          <li className="flex items-start gap-2.5">
            <Calendar size={16} className="mt-0.5 shrink-0 text-brand-600" />
            <span>{formatEventDate(event.eventDate)}</span>
          </li>
        </ul>

        <div className="mt-5 flex-1" />

        <div className="border-t border-border pt-4">
          {footer ?? (
            <Link
              href={href}
              className={buttonClasses({
                variant: "primary",
                size: "md",
                block: true,
              })}
            >
              {actionLabel}
              <ArrowRight
                size={16}
                className="transition-transform duration-200 ease-out group-hover:translate-x-0.5"
              />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
