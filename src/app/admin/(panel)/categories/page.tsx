import { AdminHeader } from "@/components/admin/admin-ui";
import { CategoriesManager } from "@/components/admin/categories-manager";
import { getCategoriesWithCounts } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const categories = await getCategoriesWithCounts();
  return (
    <>
      <AdminHeader
        eyebrow="Organization"
        title="Manage categories"
        description="Create, rename and remove the groups used to organize your portfolio."
      />
      <CategoriesManager initial={categories} />
    </>
  );
}
