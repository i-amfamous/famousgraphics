import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  href,
  linkLabel = "View all",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-10 flex flex-col items-start justify-between gap-6 sm:mb-14 md:flex-row md:items-end",
        className,
      )}
    >
      <div className="max-w-3xl">
        {eyebrow && (
          <p className="eyebrow mb-3 flex items-center gap-2">
            <span className="inline-block size-1.5 rounded-full bg-accent" />
            {eyebrow}
          </p>
        )}
        <h2 className="studio-display text-[clamp(2.25rem,5.5vw,4.5rem)] text-ink uppercase">
          {title}
        </h2>
        {description && (
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {description}
          </p>
        )}
      </div>
      {href && (
        <Link href={href} className="btn-outline shrink-0">
          {linkLabel}
          <ArrowUpRight className="size-4" />
        </Link>
      )}
    </div>
  );
}
