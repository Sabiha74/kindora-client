
"use client";

import { useEffect, useState } from "react";

interface Event {
  _id: string;
  title: string;
  description: string;
  eventType: string;
  thumbnail: string;
  location: string;
  eventDate: string;
}

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
            Upcoming Events
          </h1>
          <p className="mt-3 text-gray-600 dark:text-gray-400">
            Explore upcoming community events and make a difference.
          </p>
        </div>

        {loading ? (
          <p className="text-center text-gray-600 dark:text-gray-300">
            Loading events...
          </p>
        ) : error ? (
          <p className="text-center text-red-500">{error}</p>
        ) : events.length === 0 ? (
          <p className="text-center text-gray-600 dark:text-gray-300">
            No upcoming events available right now.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <article
                key={event._id}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900"
              >
                <img
                  src={event.thumbnail}
                  alt={event.title}
                  className="h-52 w-full object-cover"
                />

                <div className="p-5">
                  <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700 dark:bg-green-900/40 dark:text-green-300">
                    {event.eventType}
                  </span>

                  <h2 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">
                    {event.title}
                  </h2>

                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    {event.description}
                  </p>

                  <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
                    📍 {event.location}
                  </p>

                  <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                    📅{" "}
                    {new Date(event.eventDate).toLocaleString("en-BD", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </p>

                  <button
                    onClick={() => {
                      window.location.href = `/events/${event._id}`;
                    }}
                    className="mt-5 w-full rounded-lg bg-green-600 px-4 py-3 font-semibold text-white transition hover:bg-green-700"
                  >
                    View Event
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
