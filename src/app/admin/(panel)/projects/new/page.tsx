import { AdminHeader } from "@/components/admin/admin-ui";
import { ProjectForm } from "@/components/admin/project-form";
import { getCategoriesWithCounts } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function NewProjectPage() {
  const categories = await getCategoriesWithCounts();
  return (
    <>
      <AdminHeader
        eyebrow="Portfolio / New"
        title="Upload a new design"
        description="Add the details and images for a new project. Drag images to reorder them."
      />
      <ProjectForm categories={categories} />
    </>
  );
}
