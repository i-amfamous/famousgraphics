"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Maximize2 } from "lucide-react";

import { ImageFrame } from "./image-frame";
import { cn } from "@/lib/utils";
import type { CardImage } from "@/lib/types";

type Scale = "fit" | 0.75 | 0.5 | 0.25;

const scaleOptions: { value: Scale; label: string }[] = [
  { value: "fit", label: "Fit" },
  { value: 0.75, label: "3/4" },
  { value: 0.5, label: "1/2" },
  { value: 0.25, label: "1/4" },
];

const MAX_HEIGHT = 620;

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
  if (!images.length) return null;

  useEffect(() => {
    const node = frameRef.current;
    if (!node) return;
    const update = () => setAvailableWidth(node.clientWidth || 900);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const current = images[active];
  const naturalWidth = current.width || 1200;
  const naturalHeight = current.height || 900;
  const aspect = naturalWidth / naturalHeight;
  const fitWidth = Math.max(1, Math.min(availableWidth, MAX_HEIGHT * aspect));
  const displayWidth = scale === "fit" ? fitWidth : fitWidth * scale;
  const displayHeight = displayWidth / aspect;
  const displayLabel = `${Math.round(displayWidth)} × ${Math.round(displayHeight)} px`;

  return (
    <div className="min-w-0">
      <div ref={frameRef} className="dean-gallery-frame">
        <div className="dean-gallery-toolbar">
          <span className="dean-gallery-dimensions">
            Interface size <b>{displayLabel}</b>
            <span className="mx-2 opacity-40">/</span>
            Scale <b>{scale === "fit" ? "Fit" : `${Math.round(scale * 100)}%`}</b>
          </span>
          <div className="dean-gallery-scales" aria-label="Preview scale">
            {scaleOptions.map((option) => (
              <button
                key={String(option.value)}
                type="button"
                onClick={() => setScale(option.value)}
                aria-pressed={scale === option.value}
                className={cn(scale === option.value && "is-active")}
              >
                {option.label}
              </button>
            ))}
          </div>
          <a href={current.imageUrl} target="_blank" rel="noopener noreferrer" className="dean-gallery-open">
            <Maximize2 className="size-3.5" />
            Full size
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>

        <div className="dean-gallery-stage">
          <div
            key={`${current.imageUrl}-${scale}`}
            className="dean-gallery-art"
            style={{ width: `${displayWidth}px`, aspectRatio: `${naturalWidth} / ${naturalHeight}` }}
          >
            <ImageFrame
              src={sourceFor(current, displayWidth)}
              alt={`${title}, image ${active + 1}`}
              blurDataUrl={current.blurDataUrl ?? undefined}
              sizes={`${Math.round(displayWidth)}px`}
              className="size-full"
              imageClassName="object-contain"
              priority
            />
          </div>
        </div>
      </div>

      {images.length > 1 && (
        <div className="dean-gallery-thumbs no-scrollbar">
          {images.map((image, index) => (
            <button
              key={image.imageUrl}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`View image ${index + 1}`}
              className={cn(index === active && "is-active")}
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
