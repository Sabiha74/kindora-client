
/** Shape of an event as returned by the Kindora REST API. */
export interface EventItem {
  _id: string;
  title: string;
  description: string;
  eventType: string;
  thumbnail: string;
  location: string;
  eventDate: string;
  creatorEmail?: string;
  joinedAt?: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

/**
 * Loads the public list of upcoming events.
 * Reads from the existing `/api/events` endpoint — no new backend surface.
 */
export async function fetchUpcomingEvents(): Promise<EventItem[]> {
  const response = await fetch(`${API_URL}/api/events`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to load events");
  }

  const result = await response.json();

  if (Array.isArray(result)) return result;
  return Array.isArray(result?.events) ? result.events : [];
}

/** Consistent date rendering across every event surface. */
export function formatEventDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleString("en-BD", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}
