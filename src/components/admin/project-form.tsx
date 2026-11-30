"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, LoaderCircle, Save, Trash2, X } from "lucide-react";

import { ImageUploader } from "./image-uploader";
import { cn } from "@/lib/utils";
import type { CategoryCardData, UploadedImage } from "@/lib/types";

export type ProjectFormInitial = {
  id?: number;
  title: string;
  description: string;
  categoryId: number | null;
  tags: string;
  featured: boolean;
  status: "draft" | "published";
  images: UploadedImage[];
};

export function ProjectForm({
  categories,
  initial,
}: {
  categories: CategoryCardData[];
  initial?: ProjectFormInitial;
}) {
  const router = useRouter();
  const [form, setForm] = useState<ProjectFormInitial>(
    initial ?? {
      title: "",
      description: "",
      categoryId: null,
      tags: "",
      featured: false,
      status: "draft",
      images: [],
    },
  );
  const [busy, setBusy] = useState<"draft" | "published" | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState("");

  function set<K extends keyof ProjectFormInitial>(key: K, value: ProjectFormInitial[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function save(status: "draft" | "published") {
    if (!form.title.trim()) {
      setError("Please enter a project title.");
      return;
    }
    if (!form.images.length) {
      setError("Please upload at least one image.");
      return;
    }
    setBusy(status);
    setError("");
    const tags = form.tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean)
      .slice(0, 16);
    const payload = {
      title: form.title.trim(),
      description: form.description,
      categoryId: form.categoryId,
      tags,
      featured: form.featured,
      status,
      images: form.images.map((image, displayOrder) => ({
        ...(image.id ? { id: image.id } : {}),
        originalFilename: image.originalFilename,
        imageUrl: image.imageUrl,
        thumbnailUrl: image.thumbnailUrl,
        previewUrl: image.previewUrl,
        blurDataUrl: image.blurDataUrl,
        mimeType: image.mimeType,
        fileSize: image.fileSize,
        width: image.width,
        height: image.height,
        displayOrder,
      })),
    };

    try {
      const response = await fetch(
        form.id ? `/api/admin/projects/${form.id}` : "/api/admin/projects",
        {
          method: form.id ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(data.error ?? "Could not save the project");
        return;
      }
      router.push("/admin/projects");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(null);
    }
  }

  async function removeProject() {
    if (!form.id) return;
    setDeleting(true);
    setError("");
    try {
      const response = await fetch(`/api/admin/projects/${form.id}`, { method: "DELETE" });
      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        setError(data.error ?? "Could not delete the project");
        return;
      }
      router.push("/admin/projects");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setDeleting(false);
      setConfirmDelete(false);
    }
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        void save(form.status === "published" ? "published" : "draft");
      }}
      className="space-y-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link href="/admin/projects" className="inline-flex items-center gap-2 text-xs text-muted hover:text-gold">
          <ArrowLeft className="size-4" />
          Back to projects
        </Link>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            disabled={Boolean(busy)}
            onClick={() => void save("draft")}
            className="ghost-button disabled:opacity-50"
          >
            <Save className="size-4" />
            {busy === "draft" ? "Saving..." : "Save as draft"}
          </button>
          <button
            type="submit"
            disabled={Boolean(busy)}
            className="gold-button disabled:opacity-50"
          >
            {busy === "published" ? <LoaderCircle className="size-4 animate-spin" /> : null}
            {initial?.status === "published" ? "Update project" : "Publish project"}
          </button>
          {initial?.id && (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              disabled={Boolean(busy) || deleting}
              className="inline-flex items-center gap-2 rounded-lg border border-red-500/30 px-4 py-2.5 font-display text-sm font-semibold text-red-300 transition-colors hover:bg-red-500/10 disabled:opacity-50"
            >
              <Trash2 className="size-4" />
              Delete project
            </button>
          )}
        </div>
      </div>

      {error && (
        <p className="rounded-lg border border-red-500/25 bg-red-500/10 px-4 py-3 text-xs text-red-300">
          {error}
        </p>
      )}

      <div className="grid gap-7 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="space-y-7">
          <section className="card-surface p-6">
            <h2 className="mb-6 font-display text-sm font-semibold text-white">Project details</h2>
            <div className="space-y-5">
              <label className="block">
                <span className="mb-2 block text-xs font-medium text-muted">Project title *</span>
                <input
                  className="field"
                  value={form.title}
                  onChange={(event) => set("title", event.target.value)}
                  placeholder="e.g. Noir Night Event Poster"
                  maxLength={140}
                  required
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-medium text-muted">Description</span>
                <textarea
                  className="field min-h-36 resize-y"
                  value={form.description}
                  onChange={(event) => set("description", event.target.value)}
                  placeholder="Describe the brief, the idea and the result..."
                  maxLength={4000}
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-medium text-muted">
                  Tags <span className="text-muted/60">(comma separated)</span>
                </span>
                <input
                  className="field"
                  value={form.tags}
                  onChange={(event) => set("tags", event.target.value)}
                  placeholder="poster, event, luxury, print"
                />
              </label>
            </div>
          </section>

          <section className="card-surface p-6">
            <ImageUploader
              images={form.images}
              onChange={(images) => set("images", images)}
              label="Design images *"
            />
          </section>
        </div>

        <div className="space-y-7">
          <section className="card-surface p-6">
            <h2 className="mb-6 font-display text-sm font-semibold text-white">Organization</h2>
            <label className="block">
              <span className="mb-2 block text-xs font-medium text-muted">Category</span>
              <select
                className="field"
                value={form.categoryId ?? ""}
                onChange={(event) => set("categoryId", event.target.value ? Number(event.target.value) : null)}
              >
                <option value="">Uncategorized</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-lg border border-line bg-[#0d0d0d] p-4">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(event) => set("featured", event.target.checked)}
                className="mt-0.5 size-4 accent-[#151814]"
              />
              <span>
                <span className="block font-display text-sm text-white">Feature this design</span>
                <span className="mt-1 block text-xs leading-relaxed text-muted">
                  Featured projects appear in the homepage carousel.
                </span>
              </span>
            </label>

            <div className="mt-6">
              <p className="mb-2 text-xs font-medium text-muted">Publication status</p>
              <div className="grid grid-cols-2 gap-2">
                {(["draft", "published"] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => set("status", status)}
                    className={cn(
                      "rounded-lg border px-3 py-2.5 text-xs font-medium capitalize transition-colors",
                      form.status === status
                        ? "border-gold bg-gold/10 text-gold"
                        : "border-line text-muted hover:text-white",
                    )}
                  >
                    {status}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-[0.68rem] leading-relaxed text-muted/70">
                Drafts stay private. Published projects appear across the website immediately.
              </p>
            </div>
          </section>

          <section className="card-surface p-6">
            <h2 className="mb-3 font-display text-sm font-semibold text-white">Image pipeline</h2>
            <p className="text-xs leading-relaxed text-muted">
              Every upload is validated, resized and converted to WebP. A thumbnail,
              preview and full-resolution display version are generated automatically.
            </p>
          </section>
        </div>
      </div>

      {confirmDelete && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 px-5 backdrop-blur-sm">
          <div className="card-surface w-full max-w-md p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="heading-font text-xl font-bold text-white">Delete this project?</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  “{form.title}” and all of its optimized images will be permanently removed.
                  {form.status === "published" &&
                    " This design will disappear from the public website immediately."}
                  This cannot be undone.
                </p>
              </div>
              <button
                type="button"
                aria-label="Cancel delete"
                onClick={() => setConfirmDelete(false)}
                className="rounded-lg p-1 text-muted hover:text-white"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="mt-7 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="ghost-button"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void removeProject()}
                disabled={deleting}
                className="inline-flex items-center gap-2 rounded-lg bg-red-500/90 px-4 py-2.5 font-display text-sm font-semibold text-white hover:bg-red-500 disabled:opacity-50"
              >
                {deleting ? <LoaderCircle className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
                {deleting ? "Deleting..." : "Delete project"}
              </button>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
