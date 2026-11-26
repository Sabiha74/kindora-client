
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";

interface Event {
  _id: string;
  title: string;
  description: string;
  eventType: string;
  thumbnail: string;
  location: string;
  eventDate: string;
  creatorEmail: string;
}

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

  if (loading) {
    return <p className="py-20 text-center">Loading event details...</p>;
  }

  if (error || !event) {
    return (
      <p className="py-20 text-center text-red-500">
        {error || "Event not found"}
      </p>
    );
    }
    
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


  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12 dark:bg-gray-950">
      <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl bg-white shadow-lg dark:bg-gray-900">
        <img
          src={event.thumbnail}
          alt={event.title}
          className="h-72 w-full object-cover md:h-96"
        />

        <div className="p-6 md:p-10">
          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700 dark:bg-green-900/40 dark:text-green-300">
            {event.eventType}
          </span>

          <h1 className="mt-5 text-3xl font-bold text-gray-900 dark:text-white">
            {event.title}
          </h1>

          <p className="mt-5 leading-7 text-gray-600 dark:text-gray-300">
            {event.description}
          </p>

          <div className="mt-8 space-y-4 border-t border-gray-200 pt-6 dark:border-gray-700">
            <p className="text-gray-700 dark:text-gray-300">
              📍 <strong>Location:</strong> {event.location}
            </p>

            <p className="text-gray-700 dark:text-gray-300">
              📅 <strong>Date:</strong>{" "}
              {new Date(event.eventDate).toLocaleString("en-BD", {
                dateStyle: "full",
                timeStyle: "short",
              })}
            </p>

            <p className="text-gray-700 dark:text-gray-300">
              ✉️ <strong>Organizer:</strong> {event.creatorEmail}
                      </p>
                      <button
  onClick={handleJoinEvent}
  disabled={joining}
  className="mt-8 w-full rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
>
  {joining ? "Joining..." : "Join Event"}
</button>
          </div>
        </div>
      </div>
    </main>
  );
}
