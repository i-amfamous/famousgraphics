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
        "group inline-flex items-center gap-3 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-gold",
        className,
      )}
      aria-label={`${brandName} home`}
    >
      <span
        className={cn(
          "site-brand-logo relative block shrink-0",
          compact ? "size-9" : "size-11 sm:size-12",
        )}
      >
        <Image
          src={src}
          alt=""
          fill
          sizes={compact ? "36px" : "48px"}
          priority
          className="object-contain object-left transition-transform duration-300 group-hover:scale-[1.04]"
        />
      </span>
      {showWordmark ? (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display text-[0.92rem] font-bold tracking-[0.12em]",
              light ? "text-white" : "text-white",
            )}
          >
            FAMOUS
          </span>
          <span className="font-display text-[0.65rem] font-medium tracking-[0.38em] text-gold">
            GRAPHICS
          </span>
        </span>
      ) : (
        <span className="sr-only">{brandName}</span>
      )}
    </Link>
  );
}
