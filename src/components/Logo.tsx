import Image from "next/image";

/**
 * Header lockup: the official Atlas Express truck mark + wordmark.
 * The full official logo (with "Macomb, MI") is used via <FullLogo />.
 */
export function Logo({ light = true }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Image
        src={light ? "/images/logo/atlas-express-mark-light.png" : "/images/logo/atlas-express-mark-dark.png"}
        alt=""
        width={423}
        height={194}
        className="h-9 w-auto sm:h-10"
        priority
      />
      <span className="leading-none">
        <span className={`wordmark block text-[1.15rem] sm:text-xl ${light ? "text-white" : "text-ink"}`}>
          Atlas Express
        </span>
        <span className={`mt-0.5 block text-[0.6rem] font-semibold uppercase tracking-[0.34em] ${light ? "text-mist" : "text-steel"}`}>
          Transport LLC
        </span>
      </span>
      <span className="sr-only">Atlas Express Transport LLC</span>
    </span>
  );
}

export function FullLogo({ light = true, className = "w-56" }: { light?: boolean; className?: string }) {
  return (
    <Image
      src={light ? "/images/logo/atlas-express-logo-light.png" : "/images/logo/atlas-express-logo-dark.png"}
      alt="Atlas Express Transport — Macomb, MI"
      width={1200}
      height={549}
      className={`h-auto ${className}`}
    />
  );
}
