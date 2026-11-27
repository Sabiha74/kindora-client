"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/cn";
import { buttonClasses } from "@/components/ui/button";
import {
  ChevronDown,
  LayoutGrid,
  LogOut,
  Menu as MenuIcon,
  PlusSquare,
  Ticket,
  X,
} from "@/components/ui/icons";

const NAV_LINKS = [{ href: "/events", label: "Upcoming Events" }];

const ACCOUNT_LINKS = [
  { href: "/create-event", label: "Create Event", icon: PlusSquare },
  { href: "/manage-events", label: "Manage Events", icon: LayoutGrid },
  { href: "/joined-events", label: "Joined Events", icon: Ticket },
];

function Avatar({
  image,
  name,
  className,
}: {
  image?: string | null;
  name: string;
  className?: string;
}) {
  const initial = name.trim().charAt(0).toUpperCase() || "U";

  if (image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={image}
        alt={name}
        className={cn(
          "h-9 w-9 rounded-full object-cover ring-2 ring-brand-500/30 transition duration-200 group-hover:ring-brand-500",
          className
        )}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-bold text-white ring-2 ring-brand-500/30 transition duration-200 group-hover:ring-brand-500",
        className
      )}
    >
      {initial}
    </span>
  );
}

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);

  const user = session?.user;
  const displayName = user?.name || user?.email || "My Account";

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  /** Closes both the desktop dropdown and the mobile panel. */
  const closeMenus = () => {
    setMenuOpen(false);
    setProfileOpen(false);
  };

  /* Click-away + Escape handling for the profile dropdown. */
  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setProfileOpen(false);
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await authClient.signOut();
      setProfileOpen(false);
      setMenuOpen(false);
      router.push("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/85 backdrop-blur-md supports-[backdrop-filter]:bg-surface/75">
      <div className="container-page">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* ---------------------------------------------------------------- */}
          {/* Brand                                                            */}
          {/* ---------------------------------------------------------------- */}
          <Link
            href="/"
            onClick={closeMenus}
            className="shrink-0 rounded-lg outline-none transition-opacity duration-200 hover:opacity-80"
            aria-label="Kindora home"
          >
            {/* Real brand artwork. The white plate only shows on dark surfaces,
                where the transparent PNG would otherwise sit on dark green. */}
            <span className="inline-flex items-center rounded-lg p-1 dark:bg-white dark:shadow-[0_1px_4px_rgba(0,0,0,0.35)]">
              <Image
                src="/Images/Logo-trimmed.png"
                alt="Kindora"
                width={1443}
                height={393}
                priority
                sizes="140px"
                className="h-7 w-auto sm:h-8"
              />
            </span>
          </Link>

          {/* ---------------------------------------------------------------- */}
          {/* Desktop navigation                                               */}
          {/* ---------------------------------------------------------------- */}
          <nav
            aria-label="Main"
            className="hidden items-center gap-1.5 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenus}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200",
                  isActive(link.href)
                    ? "bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300"
                    : "text-muted hover:bg-surface-2 hover:text-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}

            <span
              aria-hidden="true"
              className="mx-2 hidden h-5 w-px bg-border lg:block"
            />

            {isPending ? (
              <div
                aria-hidden="true"
                className="h-9 w-28 animate-pulse rounded-lg bg-surface-2"
              />
            ) : user ? (
              /* ---------------------------------------------------------- */
              /* Logged in: avatar + dropdown                                */
              /* ---------------------------------------------------------- */
              <div className="relative" ref={profileRef}>
                <button
                  type="button"
                  onClick={() => setProfileOpen((open) => !open)}
                  aria-expanded={profileOpen}
                  aria-haspopup="menu"
                  className="group flex items-center gap-2.5 rounded-full border border-transparent py-1 pl-1 pr-2.5 transition-colors duration-200 hover:border-border hover:bg-surface-2"
                >
                  <span className="relative">
                    <Avatar image={user.image} name={displayName} />

                    {/* Hover tooltip — reveals the display name */}
                    {!profileOpen && (
                      <span
                        role="tooltip"
                        className="pointer-events-none absolute left-1/2 top-full z-50 mt-2 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-foreground px-2.5 py-1 text-xs font-medium text-background opacity-0 shadow-pop transition duration-200 group-hover:opacity-100 sm:block"
                      >
                        {displayName}
                      </span>
                    )}
                  </span>

                  <span className="hidden max-w-[10rem] truncate text-sm font-medium text-foreground lg:block">
                    {displayName}
                  </span>

                  <ChevronDown
                    size={16}
                    className={cn(
                      "text-muted transition-transform duration-200",
                      profileOpen && "rotate-180"
                    )}
                  />
                </button>

                {/* Dropdown */}
                <div
                  role="menu"
                  aria-label="Account"
                  className={cn(
                    "absolute right-0 top-[calc(100%+0.75rem)] w-64 origin-top-right overflow-hidden rounded-card border border-border bg-surface shadow-pop transition-all duration-200 ease-out",
                    profileOpen
                      ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
                      : "pointer-events-none -translate-y-2 scale-95 opacity-0"
                  )}
                >
                  <div className="flex items-center gap-3 border-b border-border bg-surface-2 p-4">
                    <Avatar image={user.image} name={displayName} />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {displayName}
                      </p>
                      <p className="truncate text-xs text-muted">
                        {user.email}
                      </p>
                    </div>
                  </div>

                  <div className="p-2">
                    {ACCOUNT_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        role="menuitem"
                        onClick={closeMenus}
                        className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-brand-50 hover:text-brand-700 dark:hover:bg-brand-900/40 dark:hover:text-brand-300"
                      >
                        <item.icon
                          size={17}
                          className="text-muted transition-colors duration-150 group-hover:text-brand-600"
                        />
                        {item.label}
                      </Link>
                    ))}

                    <div className="my-2 h-px bg-border" />

                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 transition-colors duration-150 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
                    >
                      <LogOut size={17} />
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* ---------------------------------------------------------- */
              /* Logged out                                                  */
              /* ---------------------------------------------------------- */
              <Link
                href="/login"
                onClick={closeMenus}
                className={buttonClasses({ variant: "primary", size: "sm" })}
              >
                Login
              </Link>
            )}
          </nav>

          {/* ---------------------------------------------------------------- */}
          {/* Mobile trigger                                                   */}
          {/* ---------------------------------------------------------------- */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-foreground transition-colors duration-200 hover:bg-surface-2 md:hidden"
          >
            {menuOpen ? <X size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Mobile navigation                                                   */}
        {/* ------------------------------------------------------------------ */}
        <div
          id="mobile-menu"
          className={cn(
            "overflow-hidden transition-[max-height,opacity] duration-300 ease-out md:hidden",
            menuOpen ? "max-h-[36rem] opacity-100" : "max-h-0 opacity-0"
          )}
        >
          <nav
            aria-label="Mobile"
            className="space-y-1 border-t border-border py-4"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenus}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "block rounded-xl px-3 py-3 text-base font-medium transition-colors duration-200",
                  isActive(link.href)
                    ? "bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300"
                    : "text-foreground hover:bg-surface-2 hover:text-brand-700 dark:hover:text-brand-300"
                )}
              >
                {link.label}
              </Link>
            ))}

            <div className="my-2 h-px bg-border" />

            {isPending ? (
              <div
                aria-hidden="true"
                className="space-y-2 px-1 py-2"
              >
                <div className="h-12 w-full animate-pulse rounded-xl bg-surface-2" />
                <div className="h-10 w-full animate-pulse rounded-xl bg-surface-2" />
              </div>
            ) : user ? (
              <div className="space-y-1">
                <div className="flex items-center gap-3 rounded-xl bg-surface-2 px-3 py-3">
                  <Avatar image={user.image} name={displayName} />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {displayName}
                    </p>
                    <p className="truncate text-xs text-muted">{user.email}</p>
                  </div>
                </div>

                {ACCOUNT_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenus}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-base font-medium text-foreground transition-colors duration-200 hover:bg-brand-50 hover:text-brand-700 dark:hover:bg-brand-900/40 dark:hover:text-brand-300"
                  >
                    <item.icon size={18} className="text-muted" />
                    {item.label}
                  </Link>
                ))}

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-base font-medium text-red-600 transition-colors duration-200 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                onClick={closeMenus}
                className={buttonClasses({
                  variant: "primary",
                  size: "md",
                  block: true,
                })}
              >
                Login
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
