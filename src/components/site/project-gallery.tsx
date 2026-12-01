"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Maximize2 } from "lucide-react";

import { ImageFrame } from "./image-frame";
import { STUDIO_EASE } from "./motion-primitives";
import { cn } from "@/lib/utils";
import type { CardImage } from "@/lib/types";

type Scale = "fit" | 0.75 | 0.5 | 0.25;

const scaleOptions: { value: Scale; label: string }[] = [
  { value: "fit", label: "Fit" },
  { value: 0.75, label: "3/4" },
  { value: 0.5, label: "1/2" },
  { value: 0.25, label: "1/4" },
];

const MAX_HEIGHT = 640;

function sourceFor(image: CardImage, displayWidth: number) {
  if (displayWidth <= 640 && image.thumbnailUrl) return image.thumbnailUrl;
  if (displayWidth <= 1200 && image.previewUrl) return image.previewUrl;
  return image.imageUrl;
}

export function ProjectGallery({ images, title }: { images: CardImage[]; title: string }) {
  const [active, setActive] = useState(0);
  const [scale, setScale] = useState<Scale>("fit");
  const [availableWidth, setAvailableWidth] = useState(900);
  const frameRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = frameRef.current;
    if (!node) return;
    const update = () => setAvailableWidth(Math.max(240, node.clientWidth - 32));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  if (!images.length) return null;

  const current = images[active] ?? images[0];
  const naturalWidth = current.width || 1200;
  const naturalHeight = current.height || 900;
  const aspect = naturalWidth / naturalHeight;
  const fitWidth = Math.max(1, Math.min(availableWidth, MAX_HEIGHT * aspect));
  const displayWidth = scale === "fit" ? fitWidth : fitWidth * scale;
  const displayHeight = displayWidth / aspect;
  const displayLabel = `${Math.round(displayWidth)} × ${Math.round(displayHeight)} px`;

  return (
    <div className="min-w-0">
      <div
        ref={frameRef}
        className="overflow-hidden rounded-3xl border border-line bg-sand shadow-[0_20px_50px_-28px_rgba(20,22,18,0.22)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-card px-4 py-3 text-xs text-muted sm:px-5">
          <span>
            Size <b className="font-semibold text-ink">{displayLabel}</b>
            <span className="mx-2 opacity-40">/</span>
            Scale{" "}
            <b className="font-semibold text-ink">
              {scale === "fit" ? "Fit" : `${Math.round(scale * 100)}%`}
            </b>
          </span>

          <div className="inline-flex items-center gap-1" aria-label="Preview scale">
            {scaleOptions.map((option) => (
              <button
                key={String(option.value)}
                type="button"
                onClick={() => setScale(option.value)}
                aria-pressed={scale === option.value}
                className={cn(
                  "min-w-10 rounded-full border px-2.5 py-1 font-display text-[0.7rem] font-semibold transition-all duration-200",
                  scale === option.value
                    ? "border-ink bg-ink text-card"
                    : "border-line bg-surface text-muted hover:border-ink/40 hover:text-ink",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>

          <a
            href={current.imageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-display text-xs font-semibold text-ink transition-colors hover:text-accent-deep"
          >
            <Maximize2 className="size-3.5" />
            Full size
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>

        <div className="gallery-stage-checker grid min-h-[380px] place-items-center p-4 sm:min-h-[520px] sm:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.imageUrl}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.28, ease: STUDIO_EASE }}
              className="max-w-full overflow-hidden rounded-xl bg-card shadow-[0_24px_60px_rgba(20,22,18,0.16)] transition-[width] duration-300 ease-out"
              style={{
                width: `${displayWidth}px`,
                aspectRatio: `${naturalWidth} / ${naturalHeight}`,
              }}
            >
              <ImageFrame
                src={sourceFor(current, displayWidth)}
                alt={`${title}, image ${active + 1}`}
                blurDataUrl={current.blurDataUrl ?? undefined}
                sizes={`${Math.round(displayWidth)}px`}
                className="size-full bg-card"
                imageClassName="object-contain"
                priority
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {images.length > 1 && (
        <div className="no-scrollbar mt-4 flex gap-2.5 overflow-x-auto pb-1">
          {images.map((image, index) => (
            <button
              key={image.imageUrl}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`View image ${index + 1}`}
              className={cn(
                "relative size-16 shrink-0 overflow-hidden rounded-xl border transition-all duration-200 sm:size-20",
                index === active
                  ? "border-ink ring-2 ring-accent ring-offset-2 ring-offset-surface"
                  : "border-line opacity-75 hover:-translate-y-0.5 hover:opacity-100",
              )}
            >
              <ImageFrame
                src={image.thumbnailUrl || image.imageUrl}
                alt=""
                sizes="80px"
                className="size-full"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
