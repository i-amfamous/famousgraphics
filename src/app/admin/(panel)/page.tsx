import Link from "next/link";
import { ArrowRight, Eye, FileImage, FolderOpen, LayoutGrid, Plus, Settings, Star } from "lucide-react";

import { AdminEmpty, AdminHeader, QuickAction, StatCard, StatusBadge } from "@/components/admin/admin-ui";
import { ImageFrame } from "@/components/site/image-frame";
import { getDashboardStats, getRecentProjects } from "@/lib/queries";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [stats, recent] = await Promise.all([
    getDashboardStats(),
    getRecentProjects(5),
  ]);

  return (
    <>
      <AdminHeader
        eyebrow="Overview"
        title="Dashboard"
        description="Track your portfolio and jump straight into your next update."
        actions={
          <Link href="/admin/projects/new" className="gold-button">
            <Plus className="size-4" />
            Upload new design
          </Link>
        }
      />

      <div className="admin-stats grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Total projects" value={stats.total} Icon={FileImage} />
        <StatCard label="Published" value={stats.published} Icon={Eye} hint="Live on the website" />
        <StatCard label="Drafts" value={stats.drafts} Icon={FolderOpen} hint="Not visible publicly" />
        <StatCard label="Featured" value={stats.featured} Icon={Star} hint="Shown in the carousel" />
        <StatCard label="Categories" value={stats.categories} Icon={LayoutGrid} />
        <StatCard label="Total views" value={stats.views} Icon={Eye} hint="Project page visits" />
      </div>

      <div className="admin-quick-grid mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <QuickAction
          href="/admin/projects/new"
          label="Upload new design"
          description="Add images, tags and publish"
          Icon={Plus}
        />
        <QuickAction
          href="/admin/projects"
          label="Manage portfolio"
          description="Edit, feature or remove projects"
          Icon={FolderOpen}
        />
        <QuickAction
          href="/admin/categories"
          label="Manage categories"
          description="Organise your design catalog"
          Icon={LayoutGrid}
        />
        <QuickAction
          href="/admin/settings"
          label="Website settings"
          description="Brand, hero text and WhatsApp"
          Icon={Settings}
        />
      </div>

      <section className="admin-recent card-surface mt-10 overflow-hidden">
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <div>
            <h2 className="font-display text-sm font-semibold text-white">Recently uploaded</h2>
            <p className="mt-1 text-xs text-muted">The latest changes to your portfolio</p>
          </div>
          <Link href="/admin/projects" className="inline-flex items-center gap-1 text-xs text-gold hover:underline">
            Manage all
            <ArrowRight className="size-3" />
          </Link>
        </div>
        {recent.length ? (
          <div className="divide-y divide-line">
            {recent.map((project) => (
              <Link
                key={project.id}
                href={`/admin/projects/${project.id}/edit`}
                className="flex items-center gap-4 px-6 py-4 transition-colors hover:bg-ink/[0.03]"
              >
                <div className="relative size-12 shrink-0 overflow-hidden rounded-md border border-line bg-card">
                  {project.images[0] && (
                    <ImageFrame
                      src={project.images[0].thumbnailUrl}
                      alt=""
                      sizes="48px"
                      className="size-full"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-sm text-white">{project.title}</p>
                  <p className="mt-1 text-[0.68rem] text-muted">
                    {project.category?.name ?? "Uncategorized"} · {formatDate(project.updatedAt)}
                  </p>
                </div>
                <StatusBadge status={project.status} />
              </Link>
            ))}
          </div>
        ) : (
          <div className="p-6">
            <AdminEmpty message="No projects yet. Upload your first design to get started." />
          </div>
        )}
      </section>
    </>
  );
}
