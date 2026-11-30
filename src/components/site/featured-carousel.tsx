"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MessageCircle, Pause, Play } from "lucide-react";

import { ImageFrame } from "./image-frame";
import { SectionHeading } from "./section-heading";
import { buildWhatsappLink, inquiryMessage } from "@/lib/whatsapp";
import { parseTags } from "@/lib/utils";
import type { ProjectCardData } from "@/lib/types";

export function FeaturedCarousel({
  projects,
  whatsappNumber,
}: {
  projects: ProjectCardData[];
  whatsappNumber: string;
}) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const touchStart = useRef<number | null>(null);
  const count = projects.length;
  const paused = hovered || manualPaused;

  const go = useCallback(
    (direction: number) => {
      if (!count) return;
      setIndex((current) => (current + direction + count) % count);
    },
    [count],
  );

  useEffect(() => {
    if (paused || count < 2) return;
    const timer = window.setInterval(() => go(1), 6500);
    return () => window.clearInterval(timer);
  }, [go, paused, count]);

  if (!count) return null;

  return (
    <section className="section-pad border-b border-line/60 bg-surface/60">
      <div className="container-shell">
        <SectionHeading
          title="Featured Designs"
          description="A closer look at the work we are most proud of, selected by the studio."
          href="/portfolio"
          linkLabel="Explore all work"
        />

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured designs"
          tabIndex={0}
          className="card-surface relative overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              go(-1);
            }
            if (event.key === "ArrowRight") {
              event.preventDefault();
              go(1);
            }
          }}
          onTouchStart={(event) => {
            touchStart.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            if (touchStart.current === null) return;
            const delta = (event.changedTouches[0]?.clientX ?? 0) - touchStart.current;
            if (Math.abs(delta) > 45) go(delta > 0 ? -1 : 1);
            touchStart.current = null;
          }}
        >
          <div
            className="flex touch-pan-y transition-transform duration-500 ease-out motion-reduce:transition-none"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {projects.map((project, slideIndex) => {
              const image = project.images[0];
              const whatsapp = buildWhatsappLink(whatsappNumber, inquiryMessage(project.title));
              const tags = parseTags(project.tags);
              const active = slideIndex === index;

              return (
                <article
                  key={project.id}
                  aria-hidden={!active}
                  className={`grid w-full shrink-0 lg:grid-cols-[1.15fr_0.85fr] ${active ? "" : "pointer-events-none"}`}
                >
                  <div className="relative aspect-4/3 overflow-hidden bg-[#101010] lg:aspect-auto lg:min-h-[30rem]">
                    {image && (
                      <ImageFrame
                        src={image.previewUrl || image.imageUrl}
                        alt={project.title}
                        blurDataUrl={image.blurDataUrl ?? undefined}
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        className="size-full"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 to-transparent lg:bg-gradient-to-r" />
                  </div>

                  <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                    <div className="mb-6 flex items-center gap-3">
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                        {project.category?.name ?? "Design"}
                      </span>
                      <span className="h-px w-10 bg-gold-deep/60" />
                      <span className="font-display text-xs text-muted/60" aria-live="polite">
                        {String(slideIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="heading-font text-3xl leading-tight font-bold text-white sm:text-4xl">
                      {project.title}
                    </h3>
                    <p className="mt-5 text-sm leading-[1.85] text-muted line-clamp-4">
                      {project.description || "A closer look at our creative process and attention to detail."}
                    </p>
                    {tags.length > 0 && (
                      <div className="mt-6 flex flex-wrap gap-2">
                        {tags.slice(0, 4).map((tag) => (
                          <Link
                            key={tag}
                            href={`/portfolio?tag=${encodeURIComponent(tag)}`}
                            className="rounded-full border border-line px-3 py-1 text-[0.7rem] text-muted transition-colors hover:border-gold-deep hover:text-gold"
                          >
                            {tag}
                          </Link>
                        ))}
                      </div>
                    )}

                    <div className="mt-9 flex flex-wrap gap-3">
                      <Link href={`/portfolio/${project.slug}`} className="gold-button">
                        View Project
                        <ArrowRight className="size-4" />
                      </Link>
                      {whatsapp && (
                        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="ghost-button">
                          <MessageCircle className="size-4" />
                          Request Similar
                        </a>
                      )}
                    </div>

                    <div className="mt-10 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => go(-1)}
                        aria-label="Previous design"
                        className="flex size-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-gold hover:text-gold"
                      >
                        <ArrowLeft className="size-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => go(1)}
                        aria-label="Next design"
                        className="flex size-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-gold hover:text-gold"
                      >
                        <ArrowRight className="size-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setManualPaused((value) => !value)}
                        aria-label={manualPaused ? "Play slideshow" : "Pause slideshow"}
                        className="flex size-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-gold hover:text-gold"
                      >
                        {manualPaused ? <Play className="size-4" /> : <Pause className="size-4" />}
                      </button>
                      <div className="ml-2 flex flex-wrap gap-2">
                        {projects.map((item, dotIndex) => (
                          <button
                            key={item.id}
                            type="button"
                            aria-label={`Show ${item.title}`}
                            aria-current={dotIndex === index}
                            onClick={() => setIndex(dotIndex)}
                            className={`h-1.5 rounded-full transition-all ${
                              dotIndex === index ? "w-8 bg-gold" : "w-3 bg-line hover:bg-muted"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="mt-4 text-[0.68rem] text-muted/50">Use the arrows, swipe, or press ← → to explore.</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
