"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import Banner from "@/components/banner";
import { EventCard } from "@/components/event-card";
import { buttonClasses } from "@/components/ui/button";
import {
  ArrowRight,
  BarChart,
  CheckCircle,
  Heart,
  Image as ImageIcon,
  Mail,
  MapPin,
  PlusSquare,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
} from "@/components/ui/icons";
import { CardSkeleton, EmptyState, ErrorState } from "@/components/ui/feedback";
import { fetchUpcomingEvents, type EventItem } from "@/lib/events";

/* -------------------------------------------------------------------------- */
/* Content                                                                     */
/* -------------------------------------------------------------------------- */

const FEATURES = [
  {
    icon: MapPin,
    title: "Discover local events",
    description:
      "See what's happening around you — the date, the place and the cause spelled out before you commit.",
  },
  {
    icon: Users,
    title: "Join community activities",
    description:
      "Reserve your spot in a single click and show up alongside neighbours who care about the same things.",
  },
  {
    icon: Heart,
    title: "Make a real difference",
    description:
      "Every event you attend turns into tangible help for the people, parks and places that need it most.",
  },
  {
    icon: BarChart,
    title: "Track your contributions",
    description:
      "Everything you have signed up for stays sorted in Joined Events, so your impact is easy to watch grow.",
  },
];

const PROMISES = [
  { icon: CheckCircle, label: "Open to everyone" },
  { icon: ShieldCheck, label: "Community-led events" },
  { icon: Sparkles, label: "One place for every event" },
];

type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  sub: string;
  span: string;
};

/**
 * Stock photography served straight from Unsplash's CDN. If a link ever dies
 * the tile degrades into an on-brand emerald placeholder instead of a broken
 * image — see GalleryTile below.
 */
const GALLERY: GalleryItem[] = [
  {
    src: "https://images.unsplash.com/photo-1758599668949-5118d71838fd?auto=format&fit=crop&w=900&q=72",
    alt: "Volunteers in blue shirts collecting litter along a riverbank",
    caption: "Neighbourhood clean-ups",
    sub: "Riversides, parks and streets",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1551855350-c86caeaf8707?auto=format&fit=crop&w=900&q=72",
    alt: "A volunteer planting a young sapling in a community green space",
    caption: "Greening shared spaces",
    sub: "Tree planting and gardens",
    span: "col-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=900&q=72",
    alt: "Volunteers unloading boxes of supplies at a food distribution drive",
    caption: "Food & essentials drives",
    sub: "Boxes that feed a street",
    span: "col-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1615461066159-fea0960485d5?auto=format&fit=crop&w=900&q=72",
    alt: "A nurse preparing a donor's arm at a community blood donation camp",
    caption: "Blood donation camps",
    sub: "Small pinch, big gift",
    span: "col-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1567113463300-102a7eb3cb26?auto=format&fit=crop&w=900&q=72",
    alt: "A volunteer folding donated clothes into neat stacks",
    caption: "Clothing & blanket donations",
    sub: "Warmth for the season",
    span: "col-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1588075592446-265fd1e6e76f?auto=format&fit=crop&w=900&q=72",
    alt: "A volunteer leading a bright classroom of children with their hands raised",
    caption: "Mentoring & tutoring",
    sub: "Time that changes a life",
    span: "col-span-2",
  },
];

const NEWSLETTER_PERKS = [
  { icon: MapPin, label: "New events near you" },
  { icon: Users, label: "Stories from volunteers" },
  { icon: Heart, label: "Simple ways to help" },
  { icon: CheckCircle, label: "One email a week, no noise" },
];

/* -------------------------------------------------------------------------- */
/* Gallery tile                                                                */
/* -------------------------------------------------------------------------- */

function GalleryTile({ item }: { item: GalleryItem }) {
  const [failed, setFailed] = useState(false);

  return (
    <figure
      className={cn(
        "group relative overflow-hidden rounded-card border border-border shadow-card",
        item.span
      )}
    >
      {failed ? (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-500 via-brand-700 to-brand-900 text-white/90">
          <ImageIcon size={38} />
        </div>
      ) : (
        // External CDN artwork — `next/image` would need remote pattern
        // configuration, so a plain <img> keeps next.config.ts untouched.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.src}
          alt={item.alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      )}

      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-4 pb-4 pt-12">
        <p className="text-sm font-semibold leading-snug text-white sm:text-base">
          {item.caption}
        </p>
        <p className="mt-0.5 text-xs text-white/70">{item.sub}</p>
      </figcaption>
    </figure>
  );
}

/* -------------------------------------------------------------------------- */
/* Page                                                                        */
/* -------------------------------------------------------------------------- */

export default function Home() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading"
  );

  /* Newsletter is presentation only — nothing is sent or stored. */
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    let active = true;

    fetchUpcomingEvents()
      .then((data) => {
        if (!active) return;
        setEvents(data);
        setStatus("ready");
      })
      .catch(() => {
        if (!active) return;
        setStatus("error");
      });

    return () => {
      active = false;
    };
  }, []);

  const upcoming = events.slice(0, 6);

  const handleSubscribe = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.includes("@")) return;
    setSubscribed(true);
  };

  return (
    <main className="flex-1">
      {/* ------------------------------------------------------------------ */}
      {/* Hero — brand artwork                                                */}
      {/* ------------------------------------------------------------------ */}
      <section className="bg-surface-2 pb-8 pt-6 sm:pt-8">
        <h1 className="sr-only">
          Kindora — together for a kinder community
        </h1>

        <Banner />

        <div className="container-page mt-7 sm:mt-9">
          <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm text-muted">
            {PROMISES.map((promise) => (
              <li
                key={promise.label}
                className="inline-flex items-center gap-2"
              >
                <promise.icon size={16} className="text-brand-600" />
                {promise.label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Features                                                            */}
      {/* ------------------------------------------------------------------ */}
      <section className="container-page py-16 sm:py-20">
        <div className="section-heading">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 dark:border-brand-900 dark:bg-brand-900/40 dark:text-brand-300">
            Why Kindora
          </span>
          <h2>Everything you need to give back</h2>
          <p>
            Kindora keeps discovering, joining and organising community events
            simple — so the focus stays on the impact.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative overflow-hidden rounded-card border border-border bg-surface p-6 shadow-card transition-all duration-300 ease-out hover:-translate-y-1 hover:border-brand-200 hover:shadow-card-hover dark:hover:border-brand-900"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-1 -top-4 text-6xl font-black tracking-tight text-brand-100 dark:text-brand-900/60"
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white dark:bg-brand-900/40 dark:text-brand-300 dark:group-hover:bg-brand-600 dark:group-hover:text-white">
                <feature.icon size={22} />
              </span>

              <h3 className="relative mt-5 text-lg font-semibold tracking-tight text-foreground">
                {feature.title}
              </h3>
              <p className="relative mt-2 text-sm leading-relaxed text-muted">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Upcoming events (live data)                                         */}
      {/* ------------------------------------------------------------------ */}
      <section className="bg-surface-2 py-16 sm:py-20">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-600 dark:text-brand-400">
                What&apos;s on next
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Upcoming Events
              </h2>
              <p className="mt-3 max-w-xl text-base text-muted">
                The next events on the Kindora feed — up to six, straight from
                the API.
              </p>
            </div>

            <Link
              href="/events"
              className={buttonClasses({ variant: "outline", size: "sm" })}
            >
              View all events
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-9">
            {status === "loading" ? (
              <CardSkeleton count={6} />
            ) : status === "error" ? (
              <ErrorState
                title="Events could not be loaded"
                description="We couldn't reach the Kindora API. Please try again in a moment."
                actionLabel="View all events"
                actionHref="/events"
              />
            ) : upcoming.length === 0 ? (
              <EmptyState
                title="No upcoming events yet"
                description="Community events are being planned right now. Check back soon, or be the first to create one."
                actionLabel="Create an event"
                actionHref="/create-event"
              />
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {upcoming.map((event) => (
                  <EventCard
                    key={event._id}
                    event={event}
                    actionLabel="View Details"
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Community gallery                                                   */}
      {/* ------------------------------------------------------------------ */}
      <section className="container-page py-16 sm:py-20">
        <div className="section-heading">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 dark:border-brand-900 dark:bg-brand-900/40 dark:text-brand-300">
            Community gallery
          </span>
          <h2>Kind looks like this</h2>
          <p>
            Real volunteering, in real neighbourhoods — a glimpse of the
            gatherings Kindora brings to life.
          </p>
        </div>

        <div className="mt-10 grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[190px] sm:gap-4 lg:auto-rows-[220px] lg:grid-cols-4">
          {GALLERY.map((item) => (
            <GalleryTile key={item.src} item={item} />
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Newsletter (UI only)                                                */}
      {/* ------------------------------------------------------------------ */}
      <section className="bg-surface-2 py-16 sm:py-20">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 px-6 py-12 shadow-card-hover sm:px-10 sm:py-14 lg:px-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-white/10 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-brand-300/25 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_12%_0%,rgba(255,255,255,0.16),transparent_70%)]"
            />

            <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white">
                  <Mail size={14} />
                  Newsletter
                </span>

                <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Good news, once a week.
                </h2>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-brand-100">
                  New events near you, volunteer stories and small ways to help
                  — delivered without the noise.
                </p>

                <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                  {NEWSLETTER_PERKS.map((perk) => (
                    <li
                      key={perk.label}
                      className="flex items-center gap-2.5 text-sm text-white/90"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15 text-white">
                        <perk.icon size={15} />
                      </span>
                      {perk.label}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/20 bg-white/10 p-5 shadow-pop backdrop-blur sm:p-6">
                {subscribed ? (
                  <div className="flex flex-col items-start">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand-700">
                      <CheckCircle size={24} />
                    </span>

                    <p className="mt-4 text-lg font-semibold text-white">
                      You&apos;re on the list.
                    </p>
                    <p className="mt-1 break-all text-sm leading-relaxed text-brand-100">
                      The next roundup would go to{" "}
                      <span className="font-semibold text-white">{email}</span>.
                    </p>

                    <button
                      type="button"
                      onClick={() => setSubscribed(false)}
                      className="mt-4 text-sm font-semibold text-white underline-offset-4 transition hover:underline"
                    >
                      Use a different email
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe}>
                    <label
                      htmlFor="newsletter-email"
                      className="block text-sm font-semibold text-white"
                    >
                      Email address
                    </label>
                    <input
                      id="newsletter-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="you@example.com"
                      className="mt-2 w-full rounded-xl border border-white/25 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 outline-none transition focus:border-brand-300 focus:ring-4 focus:ring-white/25"
                    />

                    <button
                      type="submit"
                      className={buttonClasses({
                        variant: "light",
                        size: "lg",
                        className: "mt-3 w-full",
                      })}
                    >
                      Subscribe
                      <Send size={16} />
                    </button>

                    <p className="mt-3 text-xs leading-relaxed text-brand-100">
                      No spam, ever. Unsubscribe with one click whenever you
                      like.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Closing call to action                                              */}
      {/* ------------------------------------------------------------------ */}
      <section className="container-page py-16 sm:py-20">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 px-6 py-14 text-center shadow-card-hover sm:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_20%_0%,rgba(255,255,255,0.18),transparent_65%)]"
          />

          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to make a difference?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-brand-100">
              Create an event for your neighbourhood, or find one to join this
              week. It only takes a minute to start.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/create-event"
                className={buttonClasses({
                  variant: "light",
                  size: "lg",
                })}
              >
                <PlusSquare size={18} />
                Create an Event
              </Link>
              <Link
                href="/events"
                className={buttonClasses({
                  variant: "outline",
                  size: "lg",
                  className:
                    "border-white/40 bg-transparent text-white hover:border-white hover:bg-white/10 hover:text-white dark:border-white/40 dark:bg-transparent dark:text-white dark:hover:bg-white/10 dark:hover:text-white",
                })}
              >
                Browse Events
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
