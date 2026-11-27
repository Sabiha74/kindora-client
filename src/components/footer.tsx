import Image from "next/image";
import Link from "next/link";
import { Leaf, Heart, Users } from "@/components/ui/icons";

const exploreLinks = [
  { href: "/events", label: "Upcoming Events" },
  { href: "/create-event", label: "Create Event" },
  { href: "/joined-events", label: "Joined Events" },
  { href: "/manage-events", label: "Manage Events" },
];

const accountLinks = [
  { href: "/login", label: "Login" },
  { href: "/register", label: "Create Account" },
];

const linkClasses =
  "text-sm text-emerald-100/70 transition-colors duration-200 hover:text-white";

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#04140e] text-emerald-100">
      {/* Ambient brand glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_12%_0%,rgba(16,185,129,0.20),transparent_65%),radial-gradient(50%_50%_at_95%_100%,rgba(52,211,153,0.12),transparent_70%)]"
      />

      <div className="container-page py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* ------------------------------------------------------------ */}
          {/* Brand                                                         */}
          {/* ------------------------------------------------------------ */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-block rounded-lg outline-none transition-opacity duration-200 hover:opacity-85"
              aria-label="Kindora home"
            >
              <Image
                src="/Images/logo.png"
                alt="Kindora"
                width={260}
                height={173}
                priority={false}
                className="-ml-2 w-[210px] mix-blend-screen sm:w-[260px]"
              />
            </Link>

            <p className="mt-2 max-w-md text-sm leading-relaxed text-emerald-100/70">
              Kindora is a community-driven event platform where neighbours
              organise, discover and join events that give back — from cleanups
              and donations to blood drives and tree planting.
            </p>

            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-2 text-xs font-semibold tracking-wide text-emerald-300">
              <Leaf size={15} />
              Small acts, big changes — together.
            </p>
          </div>

          {/* ------------------------------------------------------------ */}
          {/* Explore                                                       */}
          {/* ------------------------------------------------------------ */}
          <nav
            aria-label="Explore"
            className="lg:col-span-3 lg:col-start-7"
          >
            <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
              Explore
            </h2>
            <ul className="mt-4 space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClasses}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* ------------------------------------------------------------ */}
          {/* Get involved                                                  */}
          {/* ------------------------------------------------------------ */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
              Get involved
            </h2>
            <ul className="mt-4 space-y-3">
              {accountLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClasses}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-6 flex items-start gap-2.5 text-sm leading-relaxed text-emerald-100/60">
              <Users size={16} className="mt-0.5 shrink-0 text-emerald-400" />
              Built by volunteers, for volunteers. Every event you create or
              join makes your neighbourhood a little better.
            </p>
          </div>
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* Legal                                                            */}
        {/* ---------------------------------------------------------------- */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-emerald-100/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Kindora. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            <Heart size={13} className="text-emerald-400" />
            Together we make a difference.
          </p>
        </div>
      </div>
    </footer>
  );
}
