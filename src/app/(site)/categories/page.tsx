import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";

import { ImageFrame } from "@/components/site/image-frame";
import { getCategoriesWithCounts, getLatestProjects } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Categories",
  description: "Browse design categories from FAMOUS GRAPHICS.",
};

const accents = [
  "from-gold/18",
  "from-white/8",
  "from-gold/10",
];

export default async function CategoriesPage() {
  const [categories, projects] = await Promise.all([
    getCategoriesWithCounts(),
    getLatestProjects(20),
  ]);

  return (
    <div className="container-shell py-16 md:py-24">
      <div className="mb-14 max-w-3xl">
        <h1 className="heading-font text-4xl leading-tight font-bold text-white sm:text-5xl md:text-6xl">
          Every format. <span className="text-gold">One standard.</span>
        </h1>
        <p className="mt-6 text-sm leading-relaxed text-muted md:text-base">
          From brand marks to billboards, explore the different kinds of work we create.
        </p>
      </div>

      {categories.length ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => {
            const preview = projects.find((item) => item.category?.slug === category.slug);
            return (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="group card-surface overflow-hidden transition-all hover:-translate-y-1 hover:border-gold-deep/70"
              >
                <div className="relative aspect-16/9 overflow-hidden bg-[#101010]">
                  {preview?.images[0] ? (
                    <ImageFrame
                      src={preview.images[0].thumbnailUrl}
                      alt=""
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="size-full"
                      imageClassName="group-hover-zoom"
                    />
                  ) : (
                    <div className="flex size-full items-center justify-center">
                      <Layers className="size-8 text-muted/30" />
                    </div>
                  )}
                  <div className={`absolute inset-0 bg-gradient-to-t ${accents[index % accents.length]} to-transparent`} />
                </div>
                <div className="flex items-start justify-between gap-4 p-6">
                  <div>
                    <h2 className="heading-font text-lg font-semibold text-white group-hover:text-gold">
                      {category.name}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">
                      {category.description || "Explore projects in this category."}
                    </p>
                    <p className="mt-4 font-display text-[0.68rem] tracking-wider text-gold/80 uppercase">
                      {category.projectCount} {category.projectCount === 1 ? "project" : "projects"}
                    </p>
                  </div>
                  <ArrowUpRight className="size-5 shrink-0 text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold" />
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="card-surface p-12 text-center text-sm text-muted">
          No categories have been added yet.
        </div>
      )}
    </div>
  );
}
