
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { EventCard } from "@/components/event-card";
import { buttonClasses } from "@/components/ui/button";
import {
  EmptyState,
  ErrorState,
  PageLoader,
} from "@/components/ui/feedback";
import { ArrowRight, Ticket } from "@/components/ui/icons";
import type { EventItem } from "@/lib/events";

export default function JoinedEventsPage() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJoinedEvents = async () => {
      try {
        const authData = await authClient.token();
        const token = authData.data?.token;

        if (!token) {
          throw new Error("Please login to view joined events.");
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/events/joined`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to load joined events");
        }

        setEvents(result.events || []);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchJoinedEvents();
  }, []);

  if (loading) {
    return (
      <main className="flex flex-1 flex-col bg-surface-2">
        <PageLoader label="Loading joined events" />
      </main>
    );
  }

  const needsAuth = error.toLowerCase().includes("login");

  return (
    <main className="flex-1 bg-surface-2 py-14 sm:py-16">
      <div className="container-page">
        {/* Page header */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 dark:border-brand-900 dark:bg-brand-900/40 dark:text-brand-300">
              <Ticket size={14} />
              Your commitments
            </span>

            <h1 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              My Joined Events
            </h1>
            <p className="mt-3 text-base text-muted">
              Events you have joined, sorted by event date.
            </p>
          </div>

          <Link
            href="/events"
            className={buttonClasses({ variant: "outline", size: "sm" })}
          >
            Find more events
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Results */}
        <div className="mt-9">
          {error ? (
            needsAuth ? (
              <EmptyState
                title="You need to be signed in"
                description={error}
                actionLabel="Go to login"
                actionHref="/login"
              />
            ) : (
              <ErrorState
                title="Joined events could not be loaded"
                description={error}
                actionLabel="View upcoming events"
                actionHref="/events"
              />
            )
          ) : events.length === 0 ? (
            <EmptyState
              title="You haven't joined any events yet"
              description="When you join an event it will show up here, sorted by date so you never miss one."
              actionLabel="Explore Events"
              actionHref="/events"
            />
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {events.map((event) => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
