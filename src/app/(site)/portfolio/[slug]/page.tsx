import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Eye, MessageCircle, Tag } from "lucide-react";

import { ProjectCard } from "@/components/site/project-card";
import { ProjectGallery } from "@/components/site/project-gallery";
import { ViewTracker } from "@/components/site/view-tracker";
import { getProjectBySlug, getRelatedProjects } from "@/lib/queries";
import { getSettings, projectInquiryLink } from "@/lib/settings";
import { formatDate, parseTags } from "@/lib/utils";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.description.slice(0, 160) || `View ${project.title} by FAMOUS GRAPHICS.`,
    openGraph: {
      title: project.title,
      images: project.images[0] ? [project.images[0].previewUrl] : [],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const [settings, related] = await Promise.all([
    getSettings(),
    getRelatedProjects(project.id, project.categoryId, 3),
  ]);
  const tags = parseTags(project.tags);
  const whatsapp = projectInquiryLink(project.title, settings);

  return (
    <>
      <ViewTracker projectId={project.id} />
      <div className="container-shell py-12 md:py-20">
        <Link
          href="/portfolio"
          className="mb-10 inline-flex items-center gap-2 text-xs text-muted transition-colors hover:text-gold"
        >
          <ArrowLeft className="size-4" />
          Back to portfolio
        </Link>

        <div className="grid gap-12 lg:grid-cols-[1.5fr_0.75fr] lg:gap-16">
          <div className="min-w-0">
            <ProjectGallery images={project.images} title={project.title} />
          </div>

          <div className="lg:pt-2">
            <h1 className="heading-font text-3xl leading-[1.1] font-bold text-white sm:text-4xl lg:text-5xl">
              {project.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Eye className="size-3.5" />
                {project.views} views
              </span>
              <span>Published {formatDate(project.createdAt)}</span>
            </div>
            <p className="mt-7 text-sm leading-[1.9] text-muted">
              {project.description || "A design project by FAMOUS GRAPHICS."}
            </p>

            {tags.length > 0 && (
              <div className="mt-8">
                <p className="mb-3 flex items-center gap-2 font-display text-[0.68rem] font-semibold tracking-[0.18em] text-muted uppercase">
                  <Tag className="size-3.5" />
                  Tags
                </p>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/portfolio?tag=${encodeURIComponent(tag)}`}
                      className="rounded-full border border-line px-3 py-1.5 text-xs text-muted transition-colors hover:border-gold-deep hover:text-gold"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="card-surface mt-10 p-6">
              <p className="font-display text-sm font-semibold text-white">Interested in this design?</p>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Tell us what you need and we&apos;ll create something similar, tailored to your brand.
              </p>
              {whatsapp ? (
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="gold-button mt-5 w-full">
                  <MessageCircle className="size-4" />
                  Request Similar Design
                </a>
              ) : (
                <Link href="/contact" className="gold-button mt-5 w-full">
                  Contact us about this design
                </Link>
              )}
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-24 border-t border-line pt-16">
            <div className="mb-10 flex items-end justify-between gap-6">
              <div>
                <h2 className="heading-font text-2xl font-bold text-white sm:text-3xl">Related projects</h2>
              </div>
              <Link href="/portfolio" className="text-xs text-gold hover:underline">
                View all
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <ProjectCard key={item.id} project={item} index={index} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
