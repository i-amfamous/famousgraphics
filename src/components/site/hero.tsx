"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, MessageCircle, Sparkles } from "lucide-react";

import { ImageFrame } from "./image-frame";
import { MaskedReveal, STUDIO_EASE } from "./motion-primitives";
import type { ProjectCardData } from "@/lib/types";

const disciplines = [
  "Brand Identity",
  "Posters & Flyers",
  "Social Campaigns",
  "Logo Systems",
  "Packaging",
  "Art Direction",
  "Digital Assets",
  "Event Visuals",
];

function splitHeadline(raw: string): string[] {
  const cleaned = raw.trim();
  if (!cleaned) return ["We turn ideas", "into visual impact."];
  const words = cleaned.split(/\s+/);
  if (words.length <= 3) return [cleaned];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

export function Hero({
  brandName,
  heroTitle,
  heroDescription,
  whatsappHref,
  projects,
}: {
  brandName: string;
  heroTitle: string;
  heroDescription: string;
  whatsappHref: string;
  projects: ProjectCardData[];
}) {
  const showcase = projects.filter((p) => p.images.length > 0);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || showcase.length < 2) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % showcase.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [paused, showcase.length]);

  const current = showcase[active] ?? projects[0];
  const currentImage = current?.images[0];
  const lines = splitHeadline(heroTitle);

  return (
    <>
      <section className="studio-grid-bg relative overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-24">
        {/* Soft warm amber atmospheric glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 right-[8%] size-[420px] rounded-full bg-accent/10 blur-[120px]"
        />

        <div className="container-shell relative">
          {/* Top studio status row */}
          <div className="studio-fade-up flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-card px-4 py-2 text-xs font-medium text-ink shadow-xs">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              <span>{brandName} · Available for new projects</span>
            </div>

            <span className="hidden items-center gap-2 font-display text-xs font-medium tracking-[0.18em] text-muted uppercase sm:inline-flex">
              <Sparkles className="size-3.5 text-accent" />
              Identity · Print · Digital
            </span>
          </div>

          {/* Editorial Asymmetric Hero Grid */}
          <div className="mt-10 grid items-center gap-10 lg:mt-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <div>
              <h1 className="studio-display text-[clamp(2.85rem,6.5vw,5.75rem)] text-ink uppercase">
                {lines.map((line, index) => (
                  <MaskedReveal key={index} delay={0.08 + index * 0.1}>
                    {index === lines.length - 1 ? (
                      <>
                        {line.replace(/\.$/, "")}
                        <span className="text-accent">.</span>
                      </>
                    ) : (
                      line
                    )}
                  </MaskedReveal>
                ))}
              </h1>

              <p
                style={{ animationDelay: "180ms" }}
                className="studio-fade-up mt-7 max-w-xl text-base leading-[1.75] text-muted sm:text-lg"
              >
                {heroDescription}
              </p>

              <div
                style={{ animationDelay: "260ms" }}
                className="studio-fade-up mt-9 flex flex-wrap items-center gap-3.5"
              >
                {whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <MessageCircle className="size-4 text-accent" />
                    Start a Project
                  </a>
                ) : (
                  <Link href="/contact" className="btn-primary">
                    Start a Project
                    <ArrowUpRight className="size-4" />
                  </Link>
                )}

                <Link href="/portfolio" className="btn-outline">
                  Explore Portfolio
                  <ArrowRight className="size-4" />
                </Link>
              </div>

              <div
                style={{ animationDelay: "340ms" }}
                className="studio-fade-up mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-6 text-xs font-medium text-muted"
              >
                <span className="inline-flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-accent" />
                  5–10 day turnaround
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-accent" />
                  Print &amp; digital ready files
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-accent" />
                  Tailored brand direction
                </span>
              </div>
            </div>

            {/* Interactive Spotlight Showcase Card */}
            <div
              style={{ animationDelay: "140ms" }}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="studio-fade-up relative"
            >
              {current ? (
                <div className="card-surface overflow-hidden p-3 sm:p-3.5">
                  <Link
                    href={`/portfolio/${current.slug}`}
                    className="group relative block aspect-[4/4.3] overflow-hidden rounded-2xl bg-sand"
                  >
                    <AnimatePresence mode="wait">
                      {currentImage && (
                        <motion.div
                          key={current.id}
                          initial={{ opacity: 0, scale: 1.04 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          transition={{ duration: 0.55, ease: STUDIO_EASE }}
                          className="absolute inset-0"
                        >
                          <ImageFrame
                            src={currentImage.previewUrl || currentImage.imageUrl}
                            alt={current.title}
                            blurDataUrl={currentImage.blurDataUrl ?? undefined}
                            sizes="(max-width: 1024px) 100vw, 42vw"
                            className="size-full"
                            imageClassName="transition-transform duration-700 group-hover:scale-105"
                            priority
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent" />

                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-card">
                      <div className="min-w-0">
                        <span className="inline-block rounded-full bg-card/18 px-2.5 py-1 font-display text-[0.65rem] font-semibold tracking-[0.14em] uppercase backdrop-blur-md">
                          {current.category?.name ?? "Featured Work"}
                        </span>
                        <h2 className="heading-font mt-2 truncate text-xl font-bold sm:text-2xl">
                          {current.title}
                        </h2>
                      </div>
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent text-white shadow-md transition-transform duration-300 group-hover:rotate-45">
                        <ArrowUpRight className="size-5" />
                      </span>
                    </div>
                  </Link>

                  {showcase.length > 1 && (
                    <div className="mt-3 flex items-center justify-between px-2 py-1">
                      <span className="font-display text-[0.7rem] font-semibold tracking-[0.16em] text-muted uppercase">
                        Spotlight {String(active + 1).padStart(2, "0")} /{" "}
                        {String(showcase.length).padStart(2, "0")}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {showcase.map((item, idx) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setActive(idx)}
                            aria-label={`Preview ${item.title}`}
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                              idx === active
                                ? "w-7 bg-ink"
                                : "w-2 bg-ink/20 hover:bg-ink/45"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="card-surface flex aspect-[4/4.2] flex-col items-center justify-center p-10 text-center">
                  <span className="rounded-full bg-accent-soft px-4 py-1.5 font-display text-xs font-semibold text-accent-deep">
                    Studio Portfolio
                  </span>
                  <p className="heading-font mt-4 text-2xl font-bold text-ink">
                    Crafted for lasting visual impact.
                  </p>
                  <Link href="/portfolio" className="btn-outline mt-6">
                    Browse Catalog
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Kinetic Studio Marquee Band */}
      <div className="marquee-wrap overflow-hidden border-y border-ink bg-ink py-3.5 text-card">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {disciplines.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="inline-flex items-center gap-6 px-6 font-display text-xs font-semibold tracking-[0.2em] uppercase sm:text-sm"
                >
                  <span>{item}</span>
                  <span aria-hidden className="text-accent">
                    ✦
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
