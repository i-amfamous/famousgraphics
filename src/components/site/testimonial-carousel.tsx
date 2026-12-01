"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

import { STUDIO_EASE } from "./motion-primitives";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    quote:
      "Best designer I have worked with! Fast, professional, and the visuals look incredible. Highly recommend!",
    name: "Sarah Mitchell",
    role: "Founder, Bloom Studio",
    initials: "SM",
  },
  {
    quote:
      "FAMOUS GRAPHICS turned our rough idea into a brand we are proud to show. The turnaround was quick and every detail felt considered.",
    name: "Kofi Mensah",
    role: "Founder, Kente Collective",
    initials: "KM",
  },
  {
    quote:
      "The posters stopped people in their tracks. Clean layouts, bold type and a clear message. Exactly what our campaign needed.",
    name: "Amara Okafor",
    role: "Marketing Lead, Spotlight Events",
    initials: "AO",
  },
  {
    quote:
      "Communication was smooth from start to finish. Every revision was handled quickly and the final files were ready to use the same day.",
    name: "Nana Ama Boateng",
    role: "Owner, Solace Skincare",
    initials: "NB",
  },
  {
    quote:
      "Our social content finally looks consistent and premium. Engagement went up and the brand feels more professional everywhere.",
    name: "Ishmael Tetteh",
    role: "Creative Director, Northline Studio",
    initials: "IT",
  },
  {
    quote:
      "The brand kit gave us everything we needed in one place. Our team can now create posts confidently without guessing at colors or layouts.",
    name: "Zoe Adams",
    role: "Operations Lead, Accra Yoga House",
    initials: "ZA",
  },
];

const INTERVAL_MS = 6000;

export function TestimonialCarousel() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActive((current) => (current + 1) % testimonials.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [active, paused]);

  const goTo = (index: number) => {
    const next = (index + testimonials.length) % testimonials.length;
    setDirection(index > active ? 1 : -1);
    setActive(next);
  };

  const current = testimonials[active];

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden rounded-3xl bg-ink p-7 text-card shadow-[0_28px_70px_-30px_rgba(20,22,18,0.45)] sm:p-12 lg:p-16"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-accent/15 blur-[90px]"
      />

      <div className="relative flex min-h-[260px] flex-col justify-between sm:min-h-[290px]">
        <div className="mb-6 flex items-center justify-between">
          <span className="grid size-11 place-items-center rounded-full border border-card/15 bg-card/5 text-accent">
            <Quote className="size-5" />
          </span>
          <span className="font-display text-xs font-semibold tracking-[0.2em] text-card/60">
            {String(active + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
          </span>
        </div>

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={active}
            custom={direction}
            initial={{ opacity: 0, x: direction * 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -24 }}
            transition={{ duration: 0.42, ease: STUDIO_EASE }}
          >
            <p
              className="heading-font max-w-4xl text-xl leading-[1.35] font-semibold text-card sm:text-3xl lg:text-[2.15rem]"
              aria-live="polite"
            >
              &ldquo;{current.quote}&rdquo;
            </p>
            <div className="mt-8 flex items-center gap-4">
              <span className="grid size-12 place-items-center rounded-full bg-accent font-display text-xs font-bold text-white">
                {current.initials}
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-card sm:text-base">
                  {current.name}
                </p>
                <p className="text-xs text-card/65 sm:text-sm">{current.role}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-card/12 pt-6">
          <div className="flex items-center gap-2">
            {testimonials.map((testimonial, index) => (
              <button
                key={testimonial.name}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Show testimonial ${index + 1}`}
                aria-current={index === active}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  index === active
                    ? "w-8 bg-accent"
                    : "w-2.5 bg-card/25 hover:bg-card/50",
                )}
              />
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              aria-label="Previous testimonial"
              className="grid size-10 place-items-center rounded-full border border-card/20 text-card transition-all duration-200 hover:border-accent hover:bg-accent hover:text-white"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              aria-label="Next testimonial"
              className="grid size-10 place-items-center rounded-full border border-card/20 text-card transition-all duration-200 hover:border-accent hover:bg-accent hover:text-white"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
