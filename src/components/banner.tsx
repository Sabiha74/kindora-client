import Image from "next/image";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";

/**
 * Marketing hero artwork with the calls to action overlaid on the
 * illustration. The buttons sit on top of the artwork from `sm` upwards and
 * move below it on small screens, where the banner is too short to host them.
 */
export default function Banner() {
  return (
    <div className="container-page">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-brand-50 shadow-card">
        <Image
          src="/Images/Banner.png"
          alt="Together for a Kinder Community — Small Acts. Bigger Impact."
          width={2048}
          height={768}
          priority
          sizes="(max-width: 1280px) 100vw, 1216px"
          className="block h-auto w-full"
        />

        {/* Overlay calls to action */}
        <div className="absolute left-[7%] top-[74%] hidden gap-3 sm:flex">
          <Link
            href="/events"
            className={buttonClasses({
              variant: "primary",
              size: "md",
              className:
                "bg-brand-700 shadow-md hover:bg-brand-800 dark:bg-brand-700 dark:hover:bg-brand-800",
            })}
          >
            Explore Upcoming Events
          </Link>
          <Link
            href="/create-event"
            className={buttonClasses({
              variant: "light",
              size: "md",
              className: "border-2 border-brand-700",
            })}
          >
            Create Events
          </Link>
        </div>
      </div>

      {/* Calls to action for small screens */}
      <div className="mt-4 flex flex-col gap-3 sm:hidden">
        <Link
          href="/events"
          className={buttonClasses({ size: "lg", block: true })}
        >
          Explore Upcoming Events
        </Link>
        <Link
          href="/create-event"
          className={buttonClasses({
            variant: "outline",
            size: "lg",
            block: true,
          })}
        >
          Create Events
        </Link>
      </div>
    </div>
  );
}
