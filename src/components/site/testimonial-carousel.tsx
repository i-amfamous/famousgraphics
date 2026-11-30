"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

const testimonials = [
  {
    quote:
      "Best designer I have worked with! Fast, professional, and the website looks incredible. Highly recommend!",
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

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % testimonials.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [active]);

  const goTo = (index: number) => {
    setActive((index + testimonials.length) % testimonials.length);
  };

  const current = testimonials[active];

  return (
    <div className="dean-testimonial" role="group" aria-roledescription="carousel" aria-label="Client testimonials">
      <div key={active} className="dean-testimonial-inner">
        <p className="dean-quote" aria-live="polite">
          {current.quote}
        </p>
        <div className="dean-testimonial-meta">
          <span className="dean-avatar">{current.initials}</span>
          <div>
            <p className="font-semibold">{current.name}</p>
            <p className="text-sm opacity-70">{current.role}</p>
          </div>
        </div>
      </div>

      <div className="dean-testimonial-controls">
        <button type="button" onClick={() => goTo(active - 1)} aria-label="Previous testimonial">
          <ArrowLeft className="size-4" />
        </button>
        <div className="dean-testimonial-dots">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.name}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Show testimonial ${index + 1}`}
              aria-current={index === active}
              className={cn(index === active && "is-active")}
            />
          ))}
        </div>
        <button type="button" onClick={() => goTo(active + 1)} aria-label="Next testimonial">
          <ArrowRight className="size-4" />
        </button>
      </div>
    </div>
  );
}
