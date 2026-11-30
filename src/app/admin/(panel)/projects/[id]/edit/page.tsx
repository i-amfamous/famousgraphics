import { notFound } from "next/navigation";

import { AdminHeader } from "@/components/admin/admin-ui";
import { ProjectForm } from "@/components/admin/project-form";
import { getCategoriesWithCounts, getProjectById } from "@/lib/queries";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function EditProjectPage({ params }: Props) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const [project, categories] = await Promise.all([
    getProjectById(id),
    getCategoriesWithCounts(),
  ]);
  if (!project) notFound();

  return (
    <>
      <AdminHeader
        eyebrow="Portfolio / Edit"
        title="Edit project"
        description={`Update “${project.title}”, images, category and visibility.`}
      />
      <ProjectForm
        categories={categories}
        initial={{
          id: project.id,
          title: project.title,
          description: project.description,
          categoryId: project.categoryId,
          tags: (() => {
            try {
              const parsed: unknown = JSON.parse(project.tags);
              return Array.isArray(parsed) ? parsed.join(", ") : "";
            } catch {
              return "";
            }
          })(),
          featured: project.featured,
          status: project.status,
          images: project.images.map((image, index) => ({
            id: image.id,
            originalFilename: image.originalFilename,
            imageUrl: image.imageUrl,
            thumbnailUrl: image.thumbnailUrl,
            previewUrl: image.previewUrl,
            blurDataUrl: image.blurDataUrl,
            mimeType: image.mimeType,
            fileSize: image.fileSize,
            width: image.width,
            height: image.height,
            displayOrder: index,
          })),
        }}
      />
    </>
  );
}
