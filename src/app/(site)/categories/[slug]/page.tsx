import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { PortfolioBrowser } from "@/components/site/portfolio-browser";
import { getCategoriesWithCounts, getCategoryBySlug } from "@/lib/queries";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  return {
    title: category ? `${category.name} Designs` : "Category",
    description: category?.description || `Browse ${category?.name ?? ""} designs by FAMOUS GRAPHICS.`,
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
    <div className="container-shell py-16 md:py-24">
      <Link href="/categories" className="mb-10 inline-flex items-center gap-2 text-xs text-muted hover:text-gold">
        <ArrowLeft className="size-4" />
        All categories
      </Link>
      <div className="mb-12 max-w-3xl">
        <h1 className="heading-font text-4xl leading-tight font-bold text-white sm:text-5xl md:text-6xl">
          {category.name}
        </h1>
        <p className="mt-6 text-sm leading-relaxed text-muted md:text-base">
          {category.description || `Explore our collection of ${category.name.toLowerCase()} projects.`}
        </p>
      </div>
      <PortfolioBrowser categories={categories} initialCategory={slug} />
    </div>
  );
}
