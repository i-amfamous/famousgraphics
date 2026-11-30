"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ExternalLink, Eye, LoaderCircle, Pencil, Search, Star, Trash2 } from "lucide-react";

import { ImageFrame } from "@/components/site/image-frame";
import { StatusBadge } from "./admin-ui";
import { cn, formatDate } from "@/lib/utils";
import type { AdminProjectRow, CategoryCardData } from "@/lib/types";

export function ProjectsTable({
  projects,
  categories,
}: {
  projects: AdminProjectRow[];
  categories: CategoryCardData[];
}) {
  const router = useRouter();
  const [rows, setRows] = useState(projects);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("");
  const [busyId, setBusyId] = useState<number | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminProjectRow | null>(null);
  const [error, setError] = useState("");

  useEffect(() => setRows(projects), [projects]);

  const filtered = useMemo(
    () =>
      rows.filter((row) => {
        const matchesSearch = row.title.toLowerCase().includes(search.trim().toLowerCase());
        const matchesStatus = status === "all" || row.status === status;
        const matchesCategory =
          !category || row.category?.name === categories.find((item) => item.slug === category)?.name;
        return matchesSearch && matchesStatus && matchesCategory;
      }),
    [rows, search, status, category, categories],
  );

  async function patch(id: number, payload: Record<string, unknown>) {
    setBusyId(id);
    setError("");
    try {
      const response = await fetch(`/api/admin/projects/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        setError(data.error ?? "Update failed");
        return;
      }
      setRows((current) =>
        current.map((row) => (row.id === id ? { ...row, ...payload } : row)),
      );
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusyId(null);
    }
  }

  async function remove() {
    if (!deleteTarget) return;
    setBusyId(deleteTarget.id);
    const response = await fetch(`/api/admin/projects/${deleteTarget.id}`, { method: "DELETE" }).catch(() => null);
    setBusyId(null);
    setDeleteTarget(null);
    if (!response?.ok) {
      setError("Could not delete the project. Please try again.");
      return;
    }
    setRows((current) => current.filter((row) => row.id !== deleteTarget.id));
    router.refresh();
  }

  return (
    <>
      <div className="card-surface mb-6 flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
          <input
            className="field pl-9"
            placeholder="Search projects..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
        <select className="field sm:w-48" value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="all">All statuses</option>
          <option value="published">Published</option>
          <option value="draft">Drafts</option>
        </select>
        <select className="field sm:w-52" value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="">All categories</option>
          {categories.map((item) => (
            <option key={item.id} value={item.slug}>
              {item.name}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <p className="mb-5 rounded-lg border border-red-500/25 bg-red-500/10 px-4 py-3 text-xs text-red-300">
          {error}
        </p>
      )}

      <div className="card-surface overflow-hidden">
        <div className="hidden grid-cols-[2fr_1fr_0.8fr_1.2fr] gap-4 border-b border-line px-5 py-4 text-[0.65rem] font-semibold tracking-[0.16em] text-muted uppercase lg:grid">
          <span>Project</span>
          <span>Category</span>
          <span>Status</span>
          <span className="text-right">Actions</span>
        </div>
        {filtered.length ? (
          <div className="divide-y divide-line">
            {filtered.map((row) => (
              <div
                key={row.id}
                className="grid gap-4 px-5 py-4 lg:grid-cols-[2fr_1fr_0.8fr_1.2fr] lg:items-center"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="relative size-12 shrink-0 overflow-hidden rounded-md border border-line bg-card">
                    {row.images[0] && (
                      <ImageFrame src={row.images[0].thumbnailUrl} alt="" sizes="48px" className="size-full" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-medium text-white">{row.title}</p>
                    <p className="mt-1 flex items-center gap-2 text-[0.68rem] text-muted">
                      <Eye className="size-3" />
                      {row.views} views · {formatDate(row.updatedAt)}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-muted">{row.category?.name ?? "Uncategorized"}</p>
                <div className="flex items-center gap-2">
                  <StatusBadge status={row.status} />
                  {row.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-gold-deep/30 bg-gold/10 px-2 py-1 text-[0.62rem] font-semibold text-gold uppercase">
                      <Star className="size-3 fill-current" />
                      Featured
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap items-center justify-start gap-1.5 lg:justify-end">
                  <button
                    type="button"
                    disabled={busyId === row.id}
                    onClick={() => void patch(row.id, { featured: !row.featured })}
                    title={row.featured ? "Remove from featured" : "Mark as featured"}
                    className={cn(
                      "rounded-lg border p-2 transition-colors disabled:opacity-40",
                      row.featured
                        ? "border-gold-deep text-gold"
                        : "border-line text-muted hover:border-gold-deep hover:text-gold",
                    )}
                  >
                    {busyId === row.id ? <LoaderCircle className="size-4 animate-spin" /> : <Star className="size-4" />}
                  </button>
                  <button
                    type="button"
                    disabled={busyId === row.id}
                    onClick={() =>
                      void patch(row.id, { status: row.status === "published" ? "draft" : "published" })
                    }
                    title={row.status === "published" ? "Unpublish" : "Publish"}
                    className="rounded-lg border border-line p-2 text-muted transition-colors hover:border-gold-deep hover:text-gold disabled:opacity-40"
                  >
                    {row.status === "published" ? <Eye className="size-4" /> : <ExternalLink className="size-4" />}
                  </button>
                  <Link
                    href={`/admin/projects/${row.id}/edit`}
                    title="Edit project"
                    className="rounded-lg border border-line p-2 text-muted transition-colors hover:border-gold-deep hover:text-gold"
                  >
                    <Pencil className="size-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(row)}
                    title="Delete project"
                    className="rounded-lg border border-line p-2 text-muted transition-colors hover:border-red-400/50 hover:text-red-300"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="p-10 text-center text-sm text-muted">No projects match these filters.</p>
        )}
      </div>

      {deleteTarget && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 px-5 backdrop-blur-sm">
          <div className="card-surface w-full max-w-md p-7">
            <h3 className="heading-font text-xl font-bold text-white">Delete this project?</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              “{deleteTarget.title}” and all of its optimized images will be permanently removed.
              This cannot be undone.
            </p>
            <div className="mt-7 flex justify-end gap-3">
              <button type="button" onClick={() => setDeleteTarget(null)} className="ghost-button">
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void remove()}
                disabled={busyId !== null}
                className="inline-flex items-center gap-2 rounded-lg bg-red-500/90 px-4 py-2.5 font-display text-sm font-semibold text-white hover:bg-red-500 disabled:opacity-50"
              >
                {busyId !== null ? <LoaderCircle className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
                Delete project
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
