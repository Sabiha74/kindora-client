
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/cn";
import toast from "react-hot-toast";
import { buttonClasses } from "@/components/ui/button";
import { cardClasses } from "@/components/ui/card";
import {
  ErrorState,
  PageLoader,
} from "@/components/ui/feedback";
import {
  ArrowLeft,
  Calendar,
  Mail,
  MapPin,
  Tag,
} from "@/components/ui/icons";
import { formatEventDate, type EventItem } from "@/lib/events";

type Event = EventItem & { creatorEmail: string };

export default function EventDetailsPage() {
  const params = useParams();
  const id = params.id as string;

  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [joining, setJoining] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/events/${id}`
        );

        if (!response.ok) {
          throw new Error("Failed to load event details");
        }

        const result = await response.json();
        setEvent(result.event || result);
      } catch (err) {
        console.error(err);
        setError("Could not load event details.");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchEvent();
  }, [id]);

  const handleJoinEvent = async () => {
    try {
      setJoining(true);

      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        toast.error("Please login to join this event.");
        return;
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/events/${id}/join`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${data.token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to join event");
      }

      toast.success("Successfully joined the event!");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setJoining(false);
    }
  };

  if (loading) {
    return (
      <main className="flex flex-1 flex-col bg-surface-2">
        <PageLoader label="Loading event details" />
      </main>
    );
  }

  if (error || !event) {
    return (
      <main className="flex-1 bg-surface-2 py-14 sm:py-16">
        <div className="container-page">
          <ErrorState
            title="Event not found"
            description={error || "This event may have been removed."}
            actionLabel="Browse upcoming events"
            actionHref="/events"
          />
        </div>
      </main>
    );
  }

  return (
    <main className="bg-surface-2 py-10 sm:py-14">
      <div className="container-page">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/events"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors duration-200 hover:text-brand-700 dark:hover:text-brand-300"
          >
            <ArrowLeft size={15} />
            All upcoming events
          </Link>

          <article className={cn("mt-5 overflow-hidden", cardClasses)}>
            <div className="relative h-60 w-full overflow-hidden bg-surface-2 sm:h-72 md:h-96">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={event.thumbnail}
                alt={event.title}
                className="h-full w-full object-cover"
              />

              <span className="absolute left-4 top-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-brand-700 shadow-sm backdrop-blur dark:bg-black/70 dark:text-brand-300">
                  <Tag size={13} />
                  {event.eventType}
                </span>
              </span>
            </div>

            <div className="p-6 sm:p-9">
              <h1 className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
                {event.title}
              </h1>

              <p className="mt-5 leading-7 text-muted">{event.description}</p>

              <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-border pt-7 sm:grid-cols-3">
                <div className="flex items-start gap-3 rounded-xl bg-surface-2 p-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-900/40 dark:text-brand-300">
                    <MapPin size={17} />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-2">
                      Location
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-foreground">
                      {event.location}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl bg-surface-2 p-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-900/40 dark:text-brand-300">
                    <Calendar size={17} />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-2">
                      Date
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-foreground">
                      {formatEventDate(event.eventDate)}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl bg-surface-2 p-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-900/40 dark:text-brand-300">
                    <Mail size={17} />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-2">
                      Organizer
                    </dt>
                    <dd className="mt-1 truncate text-sm font-medium text-foreground">
                      {event.creatorEmail}
                    </dd>
                  </div>
                </div>
              </dl>

              <button
                type="button"
                onClick={handleJoinEvent}
                disabled={joining}
                className={buttonClasses({
                  size: "lg",
                  block: true,
                  className: "mt-8",
                })}
              >
                {joining ? "Joining…" : "Join Event"}
              </button>

              <p className="mt-4 text-center text-xs text-muted">
                Joining adds this event to your Joined Events list.
              </p>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
