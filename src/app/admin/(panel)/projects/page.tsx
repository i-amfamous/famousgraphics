import Link from "next/link";
import { Plus } from "lucide-react";

import { AdminHeader } from "@/components/admin/admin-ui";
import { ProjectsTable } from "@/components/admin/projects-table";
import { getAdminProjects, getCategoriesWithCounts } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  const [projects, categories] = await Promise.all([
    getAdminProjects(),
    getCategoriesWithCounts(),
  ]);

  return (
    <>
      <AdminHeader
        eyebrow="Portfolio"
        title="Manage projects"
        description="Search, edit, feature, publish or remove your design projects."
        actions={
          <Link href="/admin/projects/new" className="gold-button">
            <Plus className="size-4" />
            New project
          </Link>
        }
      />
      <ProjectsTable
        projects={projects.map((project) => ({
          id: project.id,
          title: project.title,
          slug: project.slug,
          status: project.status,
          featured: project.featured,
          views: project.views,
          updatedAt: project.updatedAt,
          category: project.category ? { name: project.category.name } : null,
          images: project.images.map((image) => ({ thumbnailUrl: image.thumbnailUrl })),
        }))}
        categories={categories}
      />
    </>
  );
}
