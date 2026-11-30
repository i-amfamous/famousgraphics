import Link from "next/link";
import { ArrowUpRight, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

export function AdminHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="admin-page-heading mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="eyebrow mb-3">{eyebrow}</p>
        <h1 className="heading-font text-2xl font-bold text-white sm:text-3xl">{title}</h1>
        {description && <p className="mt-2 text-sm text-muted">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
    </div>
  );
}

export function StatCard({
  label,
  value,
  Icon,
  hint,
}: {
  label: string;
  value: number | string;
  Icon: LucideIcon;
  hint?: string;
}) {
  return (
    <div className="admin-stat-card card-surface p-5 sm:p-6">
      <div className="flex items-start justify-between">
        <p className="text-xs font-medium text-muted">{label}</p>
        <span className="flex size-8 items-center justify-center rounded-lg border border-gold-deep/25 bg-gold/5 text-gold">
          <Icon className="size-4" />
        </span>
      </div>
      <p className="heading-font mt-5 text-3xl font-bold text-white">{value}</p>
      {hint && <p className="mt-1.5 text-[0.68rem] text-muted/70">{hint}</p>}
    </div>
  );
}

export function QuickAction({
  href,
  label,
  description,
  Icon,
}: {
  href: string;
  label: string;
  description: string;
  Icon: LucideIcon;
}) {
  return (
    <Link
      href={href}
      className="admin-quick-action group card-surface flex items-center gap-4 p-5 transition-colors hover:border-gold-deep"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-gold">
        <Icon className="size-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-sm font-semibold text-white">{label}</span>
        <span className="mt-1 block truncate text-xs text-muted">{description}</span>
      </span>
      <ArrowUpRight className="size-4 shrink-0 text-muted transition-all group-hover:text-gold" />
    </Link>
  );
}

export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-2.5 py-1 text-[0.65rem] font-semibold tracking-wide uppercase",
        status === "published"
          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
          : "border-amber-500/30 bg-amber-500/10 text-amber-300",
      )}
    >
      {status}
    </span>
  );
}

export function AdminEmpty({ message }: { message: string }) {
  return <div className="card-surface p-10 text-center text-sm text-muted">{message}</div>;
}
