
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, Input, Select, Textarea } from "@/components/ui/form";
import {
  ArrowLeft,
  Calendar,
  Image as ImageIcon,
  MapPin,
  PlusSquare,
  Tag,
} from "@/components/ui/icons";

/** Earliest datetime-local value allowed by the form (computed once). */
const MIN_EVENT_DATETIME = new Date(
  Date.now() - new Date().getTimezoneOffset() * 60000
)
  .toISOString()
  .slice(0, 16);

export default function CreateEventPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    eventType: "",
    thumbnail: "",
    location: "",
    eventDate: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      // Get Better Auth JWT
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        toast.error("Please login again to continue.");
        return;
      }

      // Send event data to Express server
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/events`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${data.token}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to create event");
      }

      toast.success("Event created successfully!");

      setFormData({
        title: "",
        description: "",
        eventType: "",
        thumbnail: "",
        location: "",
        eventDate: "",
      });

      // Upcoming Events page will be created separately.
      router.push("/");

    } catch (error) {
      console.error("Create event error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex-1 bg-surface-2 py-12 sm:py-16">
      <div className="container-page">
        <div className="mx-auto max-w-3xl">
          {/* Page header */}
          <div className="mb-8 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors duration-200 hover:text-brand-700 dark:hover:text-brand-300"
            >
              <ArrowLeft size={15} />
              Back to home
            </Link>

            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 dark:border-brand-900 dark:bg-brand-900/40 dark:text-brand-300">
              <PlusSquare size={14} />
              New event
            </span>

            <h1 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Create an Event
            </h1>
            <p className="mt-3 text-base text-muted">
              Bring your community together for a good cause.
            </p>
          </div>

          {/* Form */}
          <Card className="p-6 sm:p-9">
            <form onSubmit={handleSubmit} className="space-y-5">
              <Field label="Event Title" htmlFor="event-title" required>
                <div className="relative">
                  <Tag
                    size={17}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-2"
                  />
                  <Input
                    id="event-title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Enter event title"
                    required
                    className="pl-11"
                  />
                </div>
              </Field>

              <Field label="Description" htmlFor="event-description" required>
                <Textarea
                  id="event-description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe your event"
                  rows={5}
                  required
                />
              </Field>

              <Field label="Event Type" htmlFor="event-type" required>
                <div className="relative">
                  <Select
                    id="event-type"
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select event type</option>
                    <option value="Community Cleanup">Community Cleanup</option>
                    <option value="Food Distribution">Food Distribution</option>
                    <option value="Clothes Donation">Clothes Donation</option>
                    <option value="Tree Plantation">Tree Plantation</option>
                    <option value="Blood Donation">Blood Donation</option>
                    <option value="Other">Other</option>
                  </Select>
                </div>
              </Field>

              <Field
                label="Thumbnail Image URL"
                htmlFor="event-thumbnail"
                required
                hint="A landscape photo works best — it is shown at the top of your event card."
              >
                <div className="relative">
                  <ImageIcon
                    size={17}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-2"
                  />
                  <Input
                    id="event-thumbnail"
                    type="url"
                    name="thumbnail"
                    value={formData.thumbnail}
                    onChange={handleChange}
                    placeholder="https://example.com/image.jpg"
                    required
                    className="pl-11"
                  />
                </div>
              </Field>

              <Field label="Location" htmlFor="event-location" required>
                <div className="relative">
                  <MapPin
                    size={17}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-2"
                  />
                  <Input
                    id="event-location"
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Enter event location"
                    required
                    className="pl-11"
                  />
                </div>
              </Field>

              <Field
                label="Event Date and Time"
                htmlFor="event-date"
                required
                hint="Only future dates can be published."
              >
                <div className="relative">
                  <Calendar
                    size={17}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-2"
                  />
                  <Input
                    id="event-date"
                    type="datetime-local"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleChange}
                    required
                    min={MIN_EVENT_DATETIME}
                    className="pl-11"
                  />
                </div>
              </Field>

              <div className="pt-2">
                <Button
                  type="submit"
                  disabled={loading}
                  block
                  size="lg"
                >
                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      Creating Event…
                    </>
                  ) : (
                    <>
                      <PlusSquare size={17} />
                      Create Event
                    </>
                  )}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </main>
  );
}
