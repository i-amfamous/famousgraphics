import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Eye, MessageCircle, Tag } from "lucide-react";

import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/motion-primitives";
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
      <div className="container-shell py-8 sm:py-12 md:py-16">
        <Link
          href="/portfolio"
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 font-display text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-sand"
        >
          <ArrowLeft className="size-3.5" />
          Back to portfolio
        </Link>

        <div className="grid gap-10 lg:grid-cols-[1.45fr_0.8fr] lg:gap-14">
          <Reveal className="min-w-0">
            <ProjectGallery images={project.images} title={project.title} />
          </Reveal>

          <Reveal delay={0.1} className="lg:sticky lg:top-28 lg:self-start">
            {project.category && (
              <Link
                href={`/categories/${project.category.slug}`}
                className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3.5 py-1.5 font-display text-xs font-semibold text-accent-deep transition-colors hover:bg-accent hover:text-white"
              >
                {project.category.name}
                <ArrowUpRight className="size-3.5" />
              </Link>
            )}

            <h1 className="studio-display text-[clamp(2rem,4vw,3.35rem)] text-ink uppercase">
              {project.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-line py-3.5 text-xs font-medium text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Eye className="size-3.5 text-accent" />
                {project.views} views
              </span>
              <span>Published {formatDate(project.createdAt)}</span>
            </div>

            <p className="mt-6 text-sm leading-[1.9] text-muted sm:text-base">
              {project.description || "A design project by FAMOUS GRAPHICS."}
            </p>

            {tags.length > 0 && (
              <div className="mt-8">
                <p className="eyebrow mb-3 flex items-center gap-2">
                  <Tag className="size-3.5 text-accent" />
                  Tags
                </p>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/portfolio?tag=${encodeURIComponent(tag)}`}
                      className="rounded-full border border-line bg-card px-3.5 py-1.5 text-xs font-medium text-muted transition-colors hover:border-ink hover:text-ink"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="card-surface mt-9 p-6 sm:p-7">
              <p className="font-display text-base font-bold text-ink">
                Interested in this style?
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                Tell us what you need and we&apos;ll craft something similar, tailored specifically to your brand.
              </p>
              {whatsapp ? (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-5 w-full"
                >
                  <MessageCircle className="size-4 text-accent" />
                  Request Similar Design
                </a>
              ) : (
                <Link href="/contact" className="btn-primary mt-5 w-full">
                  Contact us about this design
                </Link>
              )}
            </div>
          </Reveal>
        </div>

        {related.length > 0 && (
          <section className="mt-24 border-t border-line pt-16">
            <Reveal>
              <div className="mb-10 flex items-end justify-between gap-6">
                <div>
                  <p className="eyebrow mb-2">Keep Exploring</p>
                  <h2 className="heading-font text-2xl font-bold text-ink sm:text-3xl">
                    Related projects
                  </h2>
                </div>
                <Link href="/portfolio" className="btn-outline">
                  View all
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </Reveal>
            <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <StaggerItem key={item.id}>
                  <ProjectCard project={item} index={index} />
                </StaggerItem>
              ))}
            </StaggerGroup>
          </section>
        )}
      </div>
    </>
  );
}
