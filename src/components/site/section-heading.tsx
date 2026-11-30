import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
  className?: string;
};

export function SectionHeading({
  title,
  description,
  href,
  linkLabel = "View all",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("dean-section-head", className)}>
      <div>
        <h2 className="dean-display dean-section-title">{title}</h2>
        {description && <p className="dean-section-sub mt-3 max-w-2xl">{description}</p>}
      </div>
      {href && (
        <Link href={href} className="dean-btn dean-btn-light">
          {linkLabel}
          <ArrowUpRight className="size-4" />
        </Link>
      )}
    </div>
  );
}
