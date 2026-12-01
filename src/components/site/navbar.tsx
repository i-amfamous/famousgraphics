"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";

import { BrandLogo } from "./brand-logo";
import { STUDIO_EASE } from "./motion-primitives";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar({
  brandName,
  logoUrl,
  whatsappHref,
}: {
  brandName: string;
  logoUrl: string;
  whatsappHref: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        className={cn(
          "studio-fade-up mx-auto flex max-w-[1320px] items-center justify-between gap-4 rounded-full border px-4 transition-all duration-300 sm:px-6",
          scrolled
            ? "h-14 border-line bg-card/90 shadow-[0_14px_40px_-14px_rgba(20,22,18,0.14)] backdrop-blur-xl"
            : "h-16 border-line/80 bg-card/75 shadow-[0_8px_24px_-14px_rgba(20,22,18,0.08)] backdrop-blur-lg",
        )}
      >
        <BrandLogo brandName={brandName} logoUrl={logoUrl} compact showWordmark />

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-full px-4 py-2 font-display text-[0.82rem] font-medium transition-colors duration-200",
                  active ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="studio-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-sand"
                  />
                )}
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          {whatsappHref ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !py-2.5 !px-4.5 !text-[0.8rem]"
            >
              <MessageCircle className="size-3.5 text-accent" />
              Let&apos;s Chat
            </a>
          ) : (
            <Link href="/contact" className="btn-primary !py-2.5 !px-4.5 !text-[0.8rem]">
              Start a Project
              <ArrowUpRight className="size-3.5" />
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex size-10 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:bg-sand lg:hidden"
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: STUDIO_EASE }}
            className="mx-auto mt-2 max-w-[1320px] overflow-hidden rounded-3xl border border-line bg-card/95 p-5 shadow-[0_24px_60px_-15px_rgba(20,22,18,0.18)] backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col">
              {links.map((link, idx) => {
                const active = isActive(link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.25, ease: STUDIO_EASE }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center justify-between border-b border-line/70 py-3.5 font-display text-base font-medium transition-colors",
                        active ? "text-accent-deep" : "text-ink",
                      )}
                    >
                      <span>{link.label}</span>
                      {active && <span className="size-2 rounded-full bg-accent" />}
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {whatsappHref ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-5 w-full"
              >
                <MessageCircle className="size-4 text-accent" />
                Let&apos;s Chat on WhatsApp
              </a>
            ) : (
              <Link href="/contact" className="btn-primary mt-5 w-full">
                Start a Project
                <ArrowUpRight className="size-4" />
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
