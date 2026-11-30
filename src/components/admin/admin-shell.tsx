"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChartNoAxesCombined,
  FolderOpen,
  LayoutGrid,
  LogOut,
  Menu,
  Settings,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Overview", Icon: ChartNoAxesCombined },
  { href: "/admin/projects", label: "Projects", Icon: FolderOpen },
  { href: "/admin/categories", label: "Categories", Icon: LayoutGrid },
  { href: "/admin/settings", label: "Settings", Icon: Settings },
];

export function AdminShell({
  children,
  email,
}: {
  children: React.ReactNode;
  email: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  async function logout() {
    setLoggingOut(true);
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => {});
    router.push("/admin/login");
    router.refresh();
  }

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="admin-brand flex h-20 items-center gap-3 border-b border-line px-6">
        <span className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-line bg-card p-1">
          <Image src="/brand-logo.png" alt="" fill sizes="40px" className="object-contain p-1" />
        </span>
        <div>
          <p className="font-display text-sm font-bold tracking-wider text-white">FAMOUS</p>
          <p className="font-display text-[0.6rem] tracking-[0.3em] text-gold">GRAPHICS</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        <p className="px-3 pb-3 font-display text-[0.62rem] font-semibold tracking-[0.2em] text-muted/60 uppercase">
          Management
        </p>
        {links.map(({ href, label, Icon }) => {
          const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={cn(
                "admin-nav-link flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                active
                  ? "active font-semibold text-gold"
                  : "text-muted hover:bg-ink/5 hover:text-ink",
              )}
            >
              <Icon className="size-4" />
              {label}
            </Link>
          );
        })}
        <div className="pt-4">
          <Link
            href="/"
            target="_blank"
            className="admin-nav-link flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted hover:bg-ink/5 hover:text-ink"
          >
            <span className="size-4 text-center text-xs">↗</span>
            View website
          </Link>
        </div>
      </nav>

      <div className="border-t border-line p-4">
        <div className="mb-3 flex items-center gap-3 px-2">
          <span className="flex size-8 items-center justify-center rounded-full border border-line bg-card font-display text-xs text-gold">
            {email.slice(0, 1).toUpperCase()}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-xs text-white">{email}</span>
            <span className="block text-[0.65rem] text-muted">Administrator</span>
          </span>
        </div>
        <button
          type="button"
          onClick={logout}
          disabled={loggingOut}
          className="admin-nav-link flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted transition-colors hover:bg-ink/5 hover:text-ink disabled:opacity-50"
        >
          <LogOut className="size-4" />
          {loggingOut ? "Signing out..." : "Sign out"}
        </button>
      </div>
    </div>
  );

  return (
    <div className="admin-shell min-h-screen">
      <aside className="admin-sidebar fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-line bg-surface lg:block">
        {sidebar}
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />
          <aside className="admin-sidebar absolute inset-y-0 left-0 w-72 border-r border-line bg-surface">
            {sidebar}
          </aside>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="admin-topbar sticky top-0 z-30 flex h-16 items-center justify-between border-b border-line px-5 sm:px-8">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open navigation"
            className="flex size-9 items-center justify-center rounded-lg border border-line text-muted lg:hidden"
          >
            <Menu className="size-4" />
          </button>
          <p className="font-display text-xs tracking-[0.2em] text-muted uppercase">
            Admin Console
          </p>
          <span className="flex items-center gap-2 text-[0.7rem] text-muted">
            <span className="size-2 rounded-full bg-emerald-400" />
            Online
          </span>
        </header>
        <div className="admin-content mx-auto w-full max-w-[1400px] px-5 py-8 sm:px-8 sm:py-10">{children}</div>
      </div>
    </div>
  );
}
