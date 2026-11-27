"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { EventCard } from "@/components/event-card";
import { buttonClasses } from "@/components/ui/button";
import {
  CardSkeleton,
  EmptyState,
  ErrorState,
} from "@/components/ui/feedback";
import { ArrowRight, Calendar, Sparkles, Users } from "@/components/ui/icons";
import type { EventItem } from "@/lib/events";

/* -------------------------------------------------------------------------- */
/* Discovery view                                                             */
/* -------------------------------------------------------------------------- */

function EventsView({ onRetry }: { onRetry: () => void }) {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeType, setActiveType] = useState("All");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/events`
        );

        if (!response.ok) {
          throw new Error("Failed to load events");
        }

        const result = await response.json();

        setEvents(Array.isArray(result) ? result : result.events || []);
      } catch (err) {
        console.error(err);
        setError("Could not load events. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  /* Soonest first, so the nearest event always leads the grid. */
  const upcoming = useMemo(() => {
    return [...events].sort((a, b) => {
      const start = Date.parse(a.eventDate);
      const end = Date.parse(b.eventDate);

      if (Number.isNaN(start)) return 1;
      if (Number.isNaN(end)) return -1;
      return start - end;
    });
  }, [events]);

  /* Categories come from the data itself — nothing hardcoded. */
  const types = useMemo(() => {
    const names = upcoming
      .map((event) => event.eventType)
      .filter((name): name is string => Boolean(name));

    return ["All", ...Array.from(new Set(names))];
  }, [upcoming]);

  const visible =
    activeType === "All"
      ? upcoming
      : upcoming.filter((event) => event.eventType === activeType);

  const showToolbar = !loading && !error && upcoming.length > 0;

  return (
    <main className="flex-1">
      {/* ------------------------------------------------------------------ */}
      {/* Page heading                                                        */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative overflow-hidden border-b border-border bg-surface">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(75%_70%_at_12%_0%,rgba(16,185,129,0.14),transparent_65%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-brand-500/10 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-[22%] hidden h-36 w-36 translate-y-1/2 rounded-full border border-brand-500/25 lg:block"
        />

        <div className="container-page relative py-14 sm:py-16 lg:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 dark:border-brand-900 dark:bg-brand-900/40 dark:text-brand-300">
            <Calendar size={14} />
            Event calendar
          </span>

          <h1 className="mt-5 max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
            Upcoming{" "}
            <span className="text-brand-600 dark:text-brand-400">Events</span>
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Browse everything the Kindora community has lined up — clean-ups,
            donation drives, workshops and gatherings. Find a cause you care
            about and reserve your spot in a single click.
          </p>

          <ul className="mt-7 flex flex-wrap items-center gap-2.5">
            {!loading && !error && (
              <li className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground shadow-sm">
                <Calendar size={15} className="text-brand-600" />
                {upcoming.length} {upcoming.length === 1 ? "event" : "events"}{" "}
                on the calendar
              </li>
            )}
            <li className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground shadow-sm">
              <Users size={15} className="text-brand-600" />
              Created by the community
            </li>
            <li className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground shadow-sm">
              <Sparkles size={15} className="text-brand-600" />
              Free to join
            </li>
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Results                                                             */}
      {/* ------------------------------------------------------------------ */}
      <div className="bg-surface-2 py-10 sm:py-12">
        <div className="container-page">
          {/* Category filter — built from the categories the API returned. */}
          {showToolbar && (
            <div className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                {types.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setActiveType(type)}
                    aria-pressed={activeType === type}
                    className={cn(
                      "rounded-full border px-4 py-2 text-sm font-medium outline-none transition-all duration-200 ease-out focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-2",
                      activeType === type
                        ? "border-brand-600 bg-brand-600 text-white shadow-sm"
                        : "border-border bg-surface text-muted hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-700 dark:hover:border-brand-800 dark:hover:text-brand-300"
                    )}
                  >
                    {type}
                  </button>
                ))}
              </div>

              <p className="text-sm text-muted" aria-live="polite">
                {activeType === "All"
                  ? `${visible.length} upcoming ${
                      visible.length === 1 ? "event" : "events"
                    }`
                  : `${visible.length} ${visible.length === 1 ? "event" : "events"} in ${activeType}`}
              </p>
            </div>
          )}

          {/* Loading / error / empty / grid */}
          <div className="mt-8">
            {loading ? (
              <CardSkeleton count={6} />
            ) : error ? (
              <ErrorState
                title="Events could not be loaded"
                description={error}
                actionLabel="Try again"
                actionOnClick={onRetry}
              />
            ) : upcoming.length === 0 ? (
              <EmptyState
                title="No upcoming events right now"
                description="There is nothing on the calendar yet. Be the first to bring your community together."
                actionLabel="Create an event"
                actionHref="/create-event"
              />
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((event) => (
                  <EventCard key={event._id} event={event} />
                ))}
              </div>
            )}
          </div>

          {!loading && !error && upcoming.length > 0 && (
            <div className="mt-12 flex flex-col items-center gap-3 text-center">
              <p className="text-sm text-muted">
                Can&apos;t find the right fit?
              </p>
              <Link
                href="/create-event"
                className={buttonClasses({ variant: "outline" })}
              >
                Organise your own event
                <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

/* -------------------------------------------------------------------------- */
/* Page                                                                        */
/* -------------------------------------------------------------------------- */

/**
 * Remounting the view on retry replays the original fetch exactly as written
 * — the request code, endpoint and error handling are never touched.
 */
export default function EventsPage() {
  const [attempt, setAttempt] = useState(0);

  return (
    <EventsView
      key={attempt}
      onRetry={() => setAttempt((value) => value + 1)}
    />
  );
}
