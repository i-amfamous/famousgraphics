import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";

import { ImageFrame } from "@/components/site/image-frame";
import { MaskedReveal, Reveal, StaggerGroup, StaggerItem } from "@/components/site/motion-primitives";
import { getCategoriesWithCounts, getLatestProjects } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Categories",
  description: "Browse design categories from FAMOUS GRAPHICS.",
};

export default async function CategoriesPage() {
  const [categories, projects] = await Promise.all([
    getCategoriesWithCounts(),
    getLatestProjects(20),
  ]);

  return (
    <div className="container-shell py-10 sm:py-16 md:py-20">
      <div className="mb-14 max-w-3xl">
        <p className="eyebrow mb-3 flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-accent" />
          Disciplines
        </p>
        <h1 className="studio-display text-[clamp(2.5rem,6vw,4.8rem)] text-ink uppercase">
          <MaskedReveal>Every format.</MaskedReveal>
          <MaskedReveal delay={0.08}>
            <span className="text-accent-deep">One standard.</span>
          </MaskedReveal>
        </h1>
        <Reveal delay={0.16}>
          <p className="mt-6 text-sm leading-relaxed text-muted md:text-base">
            From brand marks to billboards, explore the different kinds of visual craft we create.
          </p>
        </Reveal>
      </div>

      {categories.length ? (
        <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const preview = projects.find((item) => item.category?.slug === category.slug);
            return (
              <StaggerItem key={category.id}>
                <Link
                  href={`/categories/${category.slug}`}
                  className="group card-surface block overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-ink/30 hover:shadow-[0_22px_48px_-22px_rgba(20,22,18,0.22)]"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-sand">
                    {preview?.images[0] ? (
                      <ImageFrame
                        src={preview.images[0].thumbnailUrl || preview.images[0].imageUrl}
                        alt={category.name}
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="size-full"
                        imageClassName="group-hover-zoom"
                      />
                    ) : (
                      <div className="flex size-full items-center justify-center">
                        <Layers className="size-8 text-muted/40" />
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
                  </div>
                  <div className="flex items-start justify-between gap-4 p-6">
                    <div>
                      <h2 className="heading-font text-xl font-bold text-ink transition-colors group-hover:text-accent-deep">
                        {category.name}
                      </h2>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted sm:text-sm">
                        {category.description || "Explore projects in this category."}
                      </p>
                      <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-sand px-3 py-1 font-display text-[0.68rem] font-semibold tracking-wider text-ink uppercase">
                        {category.projectCount}{" "}
                        {category.projectCount === 1 ? "project" : "projects"}
                      </p>
                    </div>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line bg-surface text-ink transition-all duration-300 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-card">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      ) : (
        <div className="card-surface p-12 text-center text-sm text-muted">
          No categories have been added yet.
        </div>
      )}
    </div>
  );
}
