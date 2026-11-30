import Link from "next/link";
import { ArrowUpRight, ImageIcon } from "lucide-react";

import { ImageFrame } from "./image-frame";
import { formatDate, parseTags } from "@/lib/utils";
import type { ProjectCardData } from "@/lib/types";

type ProjectCardProps = {
  project: ProjectCardData;
  index?: number;
  priority?: boolean;
};

export function ProjectCard({ project, index = 0, priority = false }: ProjectCardProps) {
  const image = project.images[0];
  const tags = parseTags(project.tags);
  const tall = index % 5 === 2;
  const projectHref = `/portfolio/${project.slug}`;

  return (
    <article className="group card-surface overflow-hidden transition-colors duration-300 hover:border-gold-deep/70">
      <div className={tall ? "relative aspect-4/5" : "relative aspect-4/3"}>
        <Link href={projectHref} className="absolute inset-0 block" aria-label={`View ${project.title}`}>
          {image ? (
            <ImageFrame
              src={image.thumbnailUrl || image.previewUrl || image.imageUrl}
              alt={project.title}
              blurDataUrl={image.blurDataUrl ?? undefined}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="size-full"
              imageClassName="group-hover-zoom"
              priority={priority}
            />
          ) : (
            <span className="flex size-full items-center justify-center text-muted">
              <ImageIcon className="size-8 opacity-40" />
            </span>
          )}
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-70" />
          <span className="pointer-events-none absolute right-3 bottom-3 flex size-9 translate-y-2 items-center justify-center rounded-full bg-gold opacity-0 text-ink transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="size-4" />
          </span>
        </Link>
        {project.category && (
          <Link
            href={`/categories/${project.category.slug}`}
            className="absolute bottom-3 left-3 z-10 rounded-full border border-white/15 bg-black/60 px-3 py-1 font-display text-[0.65rem] font-semibold tracking-wider text-white backdrop-blur-md transition-colors hover:border-gold hover:text-gold"
          >
            {project.category.name}
          </Link>
        )}
      </div>

      <div className="p-5">
        <Link href={projectHref} className="block">
          <time className="text-[0.7rem] text-muted/70" dateTime={String(project.createdAt)}>
            {formatDate(project.createdAt)}
          </time>
          <h3 className="heading-font mt-2 truncate text-lg font-semibold text-white transition-colors group-hover:text-gold">
            {project.title}
          </h3>
          {project.description && (
            <p className="mt-2 line-clamp-2 text-[0.82rem] leading-relaxed text-muted">
              {project.description}
            </p>
          )}
        </Link>
        {tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {tags.slice(0, 3).map((tag) => (
              <Link
                key={tag}
                href={`/portfolio?tag=${encodeURIComponent(tag)}`}
                className="rounded border border-line px-2 py-0.5 text-[0.65rem] text-muted transition-colors hover:border-gold-deep hover:text-gold"
              >
                {tag}
              </Link>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
