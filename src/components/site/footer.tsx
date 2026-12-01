import Link from "next/link";
import { ArrowUpRight, Facebook, Globe, Instagram, Linkedin, Mail, MessageCircle, Twitter } from "lucide-react";

import { BrandLogo } from "./brand-logo";
import { generalInquiryLink, socialLinksOf, type SiteSettingsExt } from "@/lib/settings";
import type { CategoryCardData } from "@/lib/types";

export function Footer({
  settings,
  categories,
}: {
  settings: SiteSettingsExt;
  categories: CategoryCardData[];
}) {
  const socials = socialLinksOf(settings);
  const socialList = [
    { href: socials.instagram, label: "Instagram", Icon: Instagram },
    { href: socials.facebook, label: "Facebook", Icon: Facebook },
    { href: socials.x, label: "X", Icon: Twitter },
    { href: socials.linkedin, label: "LinkedIn", Icon: Linkedin },
    { href: socials.behance, label: "Behance", Icon: Globe },
  ].filter((item) => item.href);
  const whatsapp = generalInquiryLink(settings);

  return (
    <footer className="border-t border-line bg-card pt-16 pb-10 sm:pt-24">
      <div className="container-shell">
        <Link
          href="/contact"
          className="group flex flex-wrap items-center justify-between gap-6 border-b border-line pb-12 sm:pb-16"
        >
          <span className="studio-display text-[clamp(2.75rem,8vw,6.75rem)] text-ink uppercase transition-colors duration-300 group-hover:text-accent-deep">
            Start a project
          </span>
          <span className="grid size-16 shrink-0 place-items-center rounded-full border border-ink bg-ink text-card transition-all duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent sm:size-20">
            <ArrowUpRight className="size-7 sm:size-9" />
          </span>
        </Link>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_1.15fr]">
          <div>
            <BrandLogo brandName={settings.brandName} logoUrl={settings.logoUrl} showWordmark />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              {settings.brandDescription}
            </p>
          </div>

          <div>
            <h3 className="eyebrow mb-4">Explore</h3>
            <div className="flex flex-col gap-2.5 text-sm font-medium text-ink">
              <Link href="/" className="transition-colors hover:text-accent-deep">
                Home
              </Link>
              <Link href="/portfolio" className="transition-colors hover:text-accent-deep">
                Portfolio
              </Link>
              <Link href="/categories" className="transition-colors hover:text-accent-deep">
                Categories
              </Link>
              <Link href="/about" className="transition-colors hover:text-accent-deep">
                About
              </Link>
              <Link href="/contact" className="transition-colors hover:text-accent-deep">
                Contact
              </Link>
              <Link href="/terms" className="transition-colors hover:text-accent-deep">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>

          <div>
            <h3 className="eyebrow mb-4">Disciplines</h3>
            <div className="flex flex-col gap-2.5 text-sm font-medium text-ink">
              {categories.slice(0, 5).map((category) => (
                <Link
                  key={category.id}
                  href={`/categories/${category.slug}`}
                  className="transition-colors hover:text-accent-deep"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="eyebrow mb-4">Get in touch</h3>
            <div className="flex flex-col gap-3 text-sm font-medium text-ink">
              {whatsapp && (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-accent-deep"
                >
                  <MessageCircle className="size-4 text-accent" />
                  Chat on WhatsApp
                </a>
              )}
              {settings.email && (
                <a
                  href={`mailto:${settings.email}`}
                  className="inline-flex items-center gap-2 break-all transition-colors hover:text-accent-deep"
                >
                  <Mail className="size-4 text-accent" />
                  {settings.email}
                </a>
              )}
              <Link href="/terms" className="text-muted transition-colors hover:text-ink">
                60% deposit &amp; payment terms →
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-line pt-7 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {settings.brandName}. All rights reserved.
          </p>
          {socialList.length > 0 && (
            <div className="flex items-center gap-2">
              {socialList.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-9 place-items-center rounded-full border border-line bg-surface text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-card"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
