import type { Metadata } from "next";

import { MaskedReveal, Reveal } from "@/components/site/motion-primitives";
import { PortfolioBrowser } from "@/components/site/portfolio-browser";
import { ProjectDeck } from "@/components/ui/scroll-stacking-cards";
import { getCategoriesWithCounts, getFeaturedProjects } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Explore graphic design projects by FAMOUS GRAPHICS.",
};

type Props = { searchParams: Promise<{ [key: string]: string | string[] | undefined }> };

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function PortfolioPage({ searchParams }: Props) {
  const params = await searchParams;
  const initialCategory = firstValue(params.category) ?? "";
  const initialTag = firstValue(params.tag) ?? "";
  const initialQuery = firstValue(params.q) ?? "";
  const initialSort = firstValue(params.sort) === "oldest" ? "oldest" : "newest";

  const [categories, featured] = await Promise.all([
    getCategoriesWithCounts(),
    getFeaturedProjects(4),
  ]);
  const deckProjects = featured.flatMap((project) => {
    const image = project.images[0]?.previewUrl || project.images[0]?.imageUrl;
    return image
      ? [
          {
            name: project.title,
            summary: project.description || `${project.title} by FAMOUS GRAPHICS`,
            url: `/portfolio/${project.slug}`,
            display: project.category?.name || "View project",
            image,
            accent: "#e8881a",
          },
        ]
      : [];
  });

  return (
    <div className="container-shell py-10 sm:py-16 md:py-20">
      <div className="mb-12 max-w-3xl">
        <p className="eyebrow mb-3 flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-accent" />
          Design Archive
        </p>
        <h1 className="studio-display text-[clamp(2.5rem,6vw,4.8rem)] text-ink uppercase">
          <MaskedReveal>Work that earns</MaskedReveal>
          <MaskedReveal delay={0.08}>
            <span className="text-accent-deep">attention.</span>
          </MaskedReveal>
        </h1>
        <Reveal delay={0.16}>
          <p className="mt-6 text-sm leading-relaxed text-muted md:text-base">
            Browse our design catalog. Every project here was created with purpose,
            precision and an eye for the details that make a brand memorable.
          </p>
        </Reveal>
      </div>

      {deckProjects.length > 0 && (
        <section className="mb-20">
          <Reveal>
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow mb-2">Spotlight</p>
                <h2 className="heading-font text-2xl font-bold text-ink sm:text-3xl">
                  A closer look at our featured work
                </h2>
              </div>
              <span className="hidden text-xs font-medium text-muted sm:inline">
                Scroll through the deck ↓
              </span>
            </div>
          </Reveal>
          <ProjectDeck projects={deckProjects} />
        </section>
      )}

      <PortfolioBrowser
        categories={categories}
        initialCategory={initialCategory}
        initialTag={initialTag}
        initialQuery={initialQuery}
        initialSort={initialSort}
      />
    </div>
  );
}
