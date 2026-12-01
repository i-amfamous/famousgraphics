import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { MaskedReveal, Reveal } from "@/components/site/motion-primitives";
import { PortfolioBrowser } from "@/components/site/portfolio-browser";
import { getCategoriesWithCounts, getCategoryBySlug } from "@/lib/queries";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  return {
    title: category ? `${category.name} Designs` : "Category",
    description:
      category?.description || `Browse ${category?.name ?? ""} designs by FAMOUS GRAPHICS.`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const [category, categories] = await Promise.all([
    getCategoryBySlug(slug),
    getCategoriesWithCounts(),
  ]);
  if (!category) notFound();

  return (
    <div className="container-shell py-10 sm:py-16 md:py-20">
      <Link
        href="/categories"
        className="mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 font-display text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-sand"
      >
        <ArrowLeft className="size-3.5" />
        All categories
      </Link>
      <div className="mb-12 max-w-3xl">
        <p className="eyebrow mb-3 flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-accent" />
          Category
        </p>
        <h1 className="studio-display text-[clamp(2.5rem,6vw,4.8rem)] text-ink uppercase">
          <MaskedReveal>{category.name}</MaskedReveal>
        </h1>
        <Reveal delay={0.12}>
          <p className="mt-6 text-sm leading-relaxed text-muted md:text-base">
            {category.description ||
              `Explore our collection of ${category.name.toLowerCase()} projects.`}
          </p>
        </Reveal>
      </div>
      <PortfolioBrowser categories={categories} initialCategory={slug} />
    </div>
  );
}
