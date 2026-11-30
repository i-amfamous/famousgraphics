import Link from "next/link";
import { ArrowUpRight, Facebook, Instagram, Linkedin, Mail, MessageCircle, Twitter, Globe } from "lucide-react";

import { BrandLogo } from "./brand-logo";
import { socialLinksOf, generalInquiryLink, type SiteSettingsExt } from "@/lib/settings";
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
    <footer className="dean-footer">
      <div className="container-shell">
        <Link href="/contact" className="dean-footer-cta">
          Start a project
          <ArrowUpRight className="size-[0.32em]" />
        </Link>

        <div className="dean-footer-grid">
          <div>
            <BrandLogo brandName={settings.brandName} logoUrl={settings.logoUrl} showWordmark />
            <p className="dean-footer-note">{settings.brandDescription}</p>
          </div>

          <div>
            <h3 className="dean-footer-heading">Explore</h3>
            <div className="dean-footer-links">
              <Link href="/">Home</Link>
              <Link href="/portfolio">Projects</Link>
              <Link href="/categories">Categories</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/terms">Terms &amp; Conditions</Link>
            </div>
          </div>

          <div>
            <h3 className="dean-footer-heading">Categories</h3>
            <div className="dean-footer-links">
              {categories.slice(0, 5).map((category) => (
                <Link key={category.id} href={`/categories/${category.slug}`}>
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="dean-footer-heading">Let&apos;s talk</h3>
            <div className="dean-footer-links">
              {whatsapp && (
                <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="inline size-3.5" /> WhatsApp
                </a>
              )}
              {settings.email && (
                <a href={`mailto:${settings.email}`}>
                  <Mail className="inline size-3.5" /> {settings.email}
                </a>
              )}
              <Link href="/terms">Payment terms</Link>
            </div>
          </div>
        </div>

        <div className="dean-footer-bottom">
          <p>© {new Date().getFullYear()} {settings.brandName}. All rights reserved.</p>
          <div className="dean-footer-socials">
            {socialList.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
