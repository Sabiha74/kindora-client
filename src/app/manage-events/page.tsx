
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { EventCard } from "@/components/event-card";
import { buttonClasses } from "@/components/ui/button";
import {
  CardSkeleton,
  EmptyState,
  ErrorState,
  PageLoader,
} from "@/components/ui/feedback";
import { ArrowRight, LayoutGrid, PlusSquare } from "@/components/ui/icons";
import { fetchUpcomingEvents, type EventItem } from "@/lib/events";

/**
 * Events the signed-in member organises.
 * Reads the existing public `/api/events` feed and filters it by the
 * authenticated creator — no extra backend endpoint is required.
 */
export default function ManageEventsPage() {
  const { data: session, isPending } = authClient.useSession();

  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = session?.user;
  const email = user?.email?.toLowerCase().trim();

  useEffect(() => {
    if (!email) return;

    let active = true;

    fetchUpcomingEvents()
      .then((data) => {
        if (!active) return;
        setEvents(
          data.filter(
            (event) =>
              event.creatorEmail?.toLowerCase().trim() === email
          )
        );
      })
      .catch(() => {
        if (!active) return;
        setError("Could not load your events. Please try again.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [email]);

  const count = events.length;

  if (isPending || (user && loading)) {
    return (
      <main className="flex flex-1 flex-col bg-surface-2">
        <PageLoader label="Loading your events" />
      </main>
    );
  }

  if (!user) {
    return (
      <main className="flex-1 bg-surface-2 py-14 sm:py-16">
        <div className="container-page">
          <EmptyState
            title="Sign in to manage your events"
            description="Your created events live here. Log in to see everything you are organising."
            actionLabel="Go to login"
            actionHref="/login"
          />
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-surface-2 py-14 sm:py-16">
      <div className="container-page">
        {/* Page header */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 dark:border-brand-900 dark:bg-brand-900/40 dark:text-brand-300">
              <LayoutGrid size={14} />
              Organiser dashboard
            </span>

            <h1 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Manage Events
            </h1>
            <p className="mt-3 text-base text-muted">
              Upcoming events you have created on Kindora.
            </p>
          </div>

          <Link
            href="/create-event"
            className={buttonClasses({ size: "sm" })}
          >
            <PlusSquare size={16} />
            Create Event
          </Link>
        </div>

        {/* Results */}
        <div className="mt-9">
          {loading ? (
            <CardSkeleton count={3} />
          ) : error ? (
            <ErrorState
              title="Your events could not be loaded"
              description={error}
              actionLabel="Create a new event"
              actionHref="/create-event"
            />
          ) : events.length === 0 ? (
            <EmptyState
              title="You haven't created any upcoming events"
              description="Events you organise will appear here so you can keep an eye on them and share them with your community."
              actionLabel="Create your first event"
              actionHref="/create-event"
            />
          ) : (
            <>
              <p className="mb-5 text-sm font-medium text-muted">
                {count} upcoming {count === 1 ? "event" : "events"}
              </p>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {events.map((event) => (
                  <EventCard key={event._id} event={event} />
                ))}
              </div>

              <div className="mt-12 flex justify-center">
                <Link
                  href="/events"
                  className={buttonClasses({ variant: "outline" })}
                >
                  Browse all events
                  <ArrowRight size={16} />
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
