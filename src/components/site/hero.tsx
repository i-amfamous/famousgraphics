import Link from "next/link";
import { ArrowRight, MessageCircle, MoveUpRight } from "lucide-react";

import { generalInquiryLink, type SiteSettingsExt } from "@/lib/settings";
import type { ProjectCardData } from "@/lib/types";

export function Hero({ settings, projects }: { settings: SiteSettingsExt; projects: ProjectCardData[] }) {
  const featured = projects.find((project) => project.images[0]) ?? projects[0];
  const whatsapp = generalInquiryLink(settings);

  return (
    <section className="dean-hero">
      <div className="container-shell">
        <div className="dean-hero-top">
          <span className="dean-pill">Hi, I&apos;m {settings.brandName}</span>
          <span className="dean-hero-note">
            <span className="size-2 rounded-full bg-current" />
            Available for new projects
          </span>
        </div>

        <h1 className="dean-display dean-hero-title">
          Graphic
          <br />
          Design Studio
        </h1>

        <div className="dean-hero-bottom">
          <p className="dean-hero-desc">{settings.heroDescription}</p>
          <div className="dean-hero-actions">
            {whatsapp ? (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="dean-btn">
                <MessageCircle className="size-4" />
                i Want to Chat
              </a>
            ) : (
              <Link href="/contact" className="dean-btn">
                i Want to Chat
              </Link>
            )}
            <Link href="/portfolio" className="dean-btn dean-btn-outline">
              View projects
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>

        {featured && (
          <Link href={`/portfolio/${featured.slug}`} className="dean-hero-featured">
            <span>Featured project</span>
            <b>{featured.title}</b>
            <MoveUpRight className="size-4" />
          </Link>
        )}
      </div>
    </section>
  );
}
