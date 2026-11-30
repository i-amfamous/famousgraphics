"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, X } from "lucide-react";

import { BrandLogo } from "./brand-logo";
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
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "studio-nav fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "is-scrolled"
          : "",
        open && "is-open",
      )}
    >
      <nav className="studio-nav-inner container-shell flex h-[4.5rem] items-center justify-between gap-6">
        <BrandLogo brandName={brandName} logoUrl={logoUrl} />

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "studio-nav-link relative py-2 font-display text-[0.8rem] font-medium tracking-wide transition-colors",
                  active ? "active" : "",
                )}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-px bg-gold" />
                )}
              </Link>
            );
          })}
        </div>

        <div className="hidden lg:block">
          {whatsappHref ? (
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="gold-button !px-4 !py-2.5">
              <MessageCircle className="size-4" />
              i Want to Chat
            </a>
          ) : (
            <Link href="/contact" className="gold-button !px-4 !py-2.5">
              Let&apos;s Talk
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="studio-menu-button flex size-10 items-center justify-center rounded-lg border border-line text-white lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="studio-mobile border-t border-line bg-ink px-5 pt-4 pb-7 lg:hidden">
          <div className="flex flex-col">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "border-b border-line/60 py-3.5 font-display text-base",
                  isActive(link.href) ? "text-gold" : "text-white",
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
          {whatsappHref ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="gold-button mt-6 w-full"
            >
              <MessageCircle className="size-4" />
              i Want to Chat
            </a>
          ) : (
            <Link href="/contact" className="gold-button mt-6 w-full">
              Get in touch
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
