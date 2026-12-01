"use client";

import { useRef, type ReactNode } from "react";
import Link from "next/link";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type DeckProject = {
  name: string;
  summary: string;
  url: string;
  display?: string;
  image: string;
  accent: string;
};

export function ProjectDeck({
  projects,
  ground = "#ede7db",
  className,
  children,
}: {
  projects: DeckProject[];
  ground?: string;
  className?: string;
  children?: ReactNode;
}) {
  const deck = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: deck,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 42,
    mass: 0.35,
  });
  if (!projects.length) return null;

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={deck}
        className={cn("project-deck relative w-full rounded-3xl", className)}
        style={{ height: `${projects.length * 100}svh` }}
        aria-label="Featured projects"
      >
        <div
          className="sticky top-0 grid h-[100svh] place-items-center overflow-hidden rounded-3xl px-4 [perspective:1800px] sm:px-8 lg:px-12"
          style={{ background: ground }}
        >
          {projects.map((project, index) => (
            <DeckCard
              key={project.url}
              project={project}
              index={index}
              count={projects.length}
              progress={progress}
              still={reduce}
              ground={ground}
            />
          ))}
        </div>
      </section>
      {children}
    </MotionConfig>
  );
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const easeOut = (value: number) => 1 - (1 - value) ** 3;
const arrived = (index: number, value: number, count: number) =>
  index === 0 ? 1 : easeOut(clamp01((value * Math.max(1, count - 1) - (index - 1)) / 0.72));

function DeckCard({
  project,
  index,
  count,
  progress,
  still,
  ground,
}: {
  project: DeckProject;
  index: number;
  count: number;
  progress: MotionValue<number>;
  still: boolean;
  ground: string;
}) {
  const above = (value: number) => {
    let total = 0;
    for (let next = index + 1; next < count; next++) total += arrived(next, value, count);
    return Math.min(3, total);
  };
  const y = useTransform(
    progress,
    (value) => `${(1 - arrived(index, value, count)) * 108 - above(value) * 5}svh`,
  );
  const rotateX = useTransform(
    progress,
    (value) => -(1 - arrived(index, value, count)) * 30 + above(value) * 5,
  );
  const scale = useTransform(
    progress,
    (value) => 0.9 + 0.1 * arrived(index, value, count) - above(value) * 0.05,
  );
  const filter = useTransform(
    progress,
    (value) =>
      `blur(${((1 - arrived(index, value, count)) ** 2 * 10 + above(value) * 1.1).toFixed(2)}px)`,
  );
  const dim = useTransform(progress, (value) => above(value) * 0.14);
  const stillY = useTransform(progress, (value) =>
    arrived(index, value, count) >= 0.5 ? "0svh" : "110svh",
  );

  return (
    <motion.article
      aria-label={`${project.name}: ${project.summary}`}
      className="col-start-1 row-start-1 mt-[3svh] w-[min(100%,calc(82svh*16/9),1360px)] origin-[50%_25%] will-change-[transform,filter] max-sm:w-full"
      style={{
        zIndex: index + 1,
        ...(still ? { y: stillY } : { y, rotateX, scale, filter }),
      }}
    >
      <div
        className="relative overflow-hidden rounded-[22px] border border-line shadow-[0_40px_80px_-30px_rgba(20,22,18,0.34)]"
        style={{ background: ground }}
      >
        <Link
          href={project.url}
          aria-label={`View ${project.name} project`}
          className="group block outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt={`${project.name} project artwork`}
            loading={index < 2 ? "eager" : "lazy"}
            decoding="async"
            className="block aspect-[16/9] w-full object-cover object-top max-sm:aspect-[4/5]"
          />
          <Visit project={project} ground={ground} />
        </Link>
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-ink"
          style={{ opacity: still ? 0 : dim }}
        />
      </div>
    </motion.article>
  );
}

function Visit({ project, ground }: { project: DeckProject; ground: string }) {
  const cornerSize = 18;
  const corner = (
    <svg
      aria-hidden
      width={cornerSize}
      height={cornerSize}
      viewBox={`0 0 ${cornerSize} ${cornerSize}`}
      className="block"
    >
      <path
        d={`M${cornerSize} 0 V${cornerSize} H0 A${cornerSize} ${cornerSize} 0 0 0 ${cornerSize} 0 Z`}
        fill={ground}
      />
    </svg>
  );
  return (
    <div className="absolute right-0 bottom-0 z-10">
      <div className="absolute right-0 bottom-full">{corner}</div>
      <div className="absolute right-full bottom-0">{corner}</div>
      <div
        className="flex items-center gap-3 rounded-tl-[20px] py-3 pr-2 pl-4 text-ink sm:gap-4 sm:py-4 sm:pl-6"
        style={{ background: ground }}
      >
        <span className="flex flex-col leading-tight">
          <span className="font-display text-[15px] font-bold tracking-[-0.015em] sm:text-[19px]">
            {project.name}
          </span>
          <span className="text-[12px] text-muted underline-offset-4 group-hover:underline sm:text-[14px]">
            {project.display ?? "View project"}
          </span>
        </span>
        <span
          className="grid size-10 place-items-center rounded-full text-white transition-transform duration-300 group-hover:rotate-45 sm:size-12"
          style={{ background: project.accent }}
        >
          <ArrowUpRight className="size-5" strokeWidth={2.2} />
        </span>
      </div>
    </div>
  );
}
