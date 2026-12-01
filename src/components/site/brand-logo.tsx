import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

type BrandLogoProps = {
  logoUrl?: string;
  brandName: string;
  compact?: boolean;
  className?: string;
  light?: boolean;
  showWordmark?: boolean;
};

export function BrandLogo({
  logoUrl,
  brandName,
  compact = false,
  className,
  light = false,
  showWordmark = false,
}: BrandLogoProps) {
  const src = logoUrl || "/brand-logo.png";

  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-accent",
        className,
      )}
      aria-label={`${brandName} home`}
    >
      <span
        className={cn(
          "relative block shrink-0 overflow-hidden",
          compact ? "size-9" : "size-10 sm:size-11",
        )}
      >
        <Image
          src={src}
          alt=""
          fill
          sizes={compact ? "36px" : "44px"}
          priority
          className="object-contain object-left transition-transform duration-300 ease-out group-hover:scale-105"
        />
      </span>
      {showWordmark ? (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display text-[0.95rem] font-bold tracking-[0.1em]",
              light ? "text-card" : "text-ink",
            )}
          >
            FAMOUS
          </span>
          <span
            className={cn(
              "mt-0.5 font-display text-[0.62rem] font-semibold tracking-[0.34em]",
              light ? "text-accent" : "text-accent-deep",
            )}
          >
            GRAPHICS
          </span>
        </span>
      ) : (
        <span className="sr-only">{brandName}</span>
      )}
    </Link>
  );
}
