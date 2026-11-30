import type { Metadata } from "next";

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
    return image ? [{
      name: project.title,
      summary: project.description || `${project.title} by FAMOUS GRAPHICS`,
      url: `/portfolio/${project.slug}`,
      display: project.category?.name || "View project",
      image,
      accent: "#151814",
    }] : [];
  });
  return (
    <div className="container-shell py-16 md:py-24">
      <div className="mb-12 max-w-3xl">
        <h1 className="heading-font text-4xl leading-tight font-bold text-white sm:text-5xl md:text-6xl">
          Work that earns <span className="text-gold">attention.</span>
        </h1>
        <p className="mt-6 text-sm leading-relaxed text-muted md:text-base">
          Browse our design catalog. Every project here was created with purpose,
          precision and an eye for the details that make a brand memorable.
        </p>
      </div>
      {deckProjects.length > 0 && (
        <section className="mb-20 -mx-5 sm:-mx-8 lg:-mx-12">
          <div className="container-shell pb-6">
            <h2 className="heading-font mt-2 text-2xl font-semibold text-white sm:text-3xl">A closer look at our featured work</h2>
          </div>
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
