import Image from "next/image";

import { cn } from "@/lib/utils";

type ImageFrameProps = {
  src: string;
  alt: string;
  blurDataUrl?: string;
  sizes?: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
};

export function ImageFrame({
  src,
  alt,
  blurDataUrl,
  sizes = "(max-width: 768px) 100vw, 33vw",
  className,
  imageClassName,
  priority = false,
}: ImageFrameProps) {
  return (
    <span className={cn("relative block overflow-hidden bg-[#141414]", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        placeholder={blurDataUrl ? "blur" : "empty"}
        blurDataURL={blurDataUrl || undefined}
        className={cn("object-cover", imageClassName)}
      />
    </span>
  );
}
