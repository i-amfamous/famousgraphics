"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, Pencil, Plus, Trash2, X } from "lucide-react";

import type { CategoryCardData } from "@/lib/types";

type FormState = { name: string; description: string };

export function CategoriesManager({ initial }: { initial: CategoryCardData[] }) {
  const router = useRouter();
  const [categories, setCategories] = useState(initial);
  const [form, setForm] = useState<FormState>({ name: "", description: "" });
  const [editing, setEditing] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<FormState>({ name: "", description: "" });
  const [busy, setBusy] = useState(false);
  const [deleting, setDeleting] = useState<CategoryCardData | null>(null);
  const [error, setError] = useState("");

  async function request(url: string, method: "POST" | "PATCH" | "DELETE", body?: object) {
    setBusy(true);
    setError("");
    try {
      const response = await fetch(url, {
        method,
        headers: body ? { "Content-Type": "application/json" } : undefined,
        body: body ? JSON.stringify(body) : undefined,
      });
      const data = (await response.json()) as { error?: string; category?: CategoryCardData };
      if (!response.ok) throw new Error(data.error ?? "Request failed");
      router.refresh();
      return data;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Request failed");
      return null;
    } finally {
      setBusy(false);
    }
  }

  async function add(event: React.FormEvent) {
    event.preventDefault();
    const result = await request("/api/admin/categories", "POST", form);
    if (result?.category) {
      setCategories((current) => [...current, { ...result.category!, projectCount: 0 }]);
      setForm({ name: "", description: "" });
    }
  }

  async function save(id: number) {
    const result = await request(`/api/admin/categories/${id}`, "PATCH", editForm);
    if (result?.category) {
      setCategories((current) =>
        current.map((item) => (item.id === id ? { ...item, ...result.category! } : item)),
      );
      setEditing(null);
    }
  }

  async function remove() {
    if (!deleting) return;
    const result = await request(`/api/admin/categories/${deleting.id}`, "DELETE");
    if (result) {
      setCategories((current) => current.filter((item) => item.id !== deleting.id));
      setDeleting(null);
    }
  }

  return (
    <div className="grid gap-7 lg:grid-cols-[0.75fr_1.25fr]">
      <form onSubmit={add} className="card-surface h-fit p-6">
        <h2 className="font-display text-sm font-semibold text-white">Add a category</h2>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          Create a new group for your designs. Slugs are generated automatically.
        </p>
        <div className="mt-6 space-y-4">
          <label className="block">
            <span className="mb-2 block text-xs font-medium text-muted">Name</span>
            <input
              className="field"
              value={form.name}
              onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
              placeholder="e.g. Packaging Design"
              required
              minLength={2}
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-xs font-medium text-muted">Description</span>
            <textarea
              className="field min-h-24 resize-y"
              value={form.description}
              onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
              placeholder="A short description of this category"
            />
          </label>
        </div>
        {error && <p className="mt-4 text-xs text-red-300">{error}</p>}
        <button type="submit" disabled={busy} className="gold-button mt-6 w-full disabled:opacity-50">
          {busy ? <LoaderCircle className="size-4 animate-spin" /> : <Plus className="size-4" />}
          Add category
        </button>
      </form>

      <div className="card-surface overflow-hidden">
        <div className="border-b border-line px-6 py-5">
          <h2 className="font-display text-sm font-semibold text-white">
            Categories <span className="ml-1 text-muted">({categories.length})</span>
          </h2>
        </div>
        {categories.length ? (
          <div className="divide-y divide-line">
            {categories.map((category) => (
              <div key={category.id} className="p-5">
                {editing === category.id ? (
                  <div className="space-y-3">
                    <input
                      className="field"
                      value={editForm.name}
                      onChange={(event) => setEditForm((current) => ({ ...current, name: event.target.value }))}
                    />
                    <textarea
                      className="field min-h-20 resize-y"
                      value={editForm.description}
                      onChange={(event) =>
                        setEditForm((current) => ({ ...current, description: event.target.value }))
                      }
                    />
                    <div className="flex gap-2">
                      <button type="button" onClick={() => void save(category.id)} disabled={busy} className="gold-button !py-2 !text-xs">
                        Save
                      </button>
                      <button type="button" onClick={() => setEditing(null)} className="ghost-button !py-2 !text-xs">
                        <X className="size-3.5" />
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-4">
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-sm font-medium text-white">{category.name}</p>
                      <p className="mt-1 truncate text-xs text-muted">
                        /{category.slug} · {category.projectCount} {category.projectCount === 1 ? "project" : "projects"}
                      </p>
                      {category.description && (
                        <p className="mt-1.5 line-clamp-1 text-[0.7rem] text-muted/70">{category.description}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      aria-label={`Edit ${category.name}`}
                      onClick={() => {
                        setEditing(category.id);
                        setEditForm({ name: category.name, description: category.description });
                      }}
                      className="rounded-lg border border-line p-2 text-muted hover:border-gold-deep hover:text-gold"
                    >
                      <Pencil className="size-4" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${category.name}`}
                      onClick={() => setDeleting(category)}
                      className="rounded-lg border border-line p-2 text-muted hover:border-red-400/50 hover:text-red-300"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="p-10 text-center text-sm text-muted">No categories yet.</p>
        )}
      </div>

      {deleting && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 px-5 backdrop-blur-sm">
          <div className="card-surface w-full max-w-md p-7">
            <h3 className="heading-font text-xl font-bold text-white">Delete category?</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              “{deleting.name}” will be removed. Its {deleting.projectCount} project
              {deleting.projectCount === 1 ? "" : "s"} will stay in the portfolio as uncategorized :
              nothing will be deleted by mistake.
            </p>
            <div className="mt-7 flex justify-end gap-3">
              <button type="button" onClick={() => setDeleting(null)} className="ghost-button">Cancel</button>
              <button
                type="button"
                onClick={() => void remove()}
                disabled={busy}
                className="inline-flex items-center gap-2 rounded-lg bg-red-500/90 px-4 py-2.5 font-display text-sm font-semibold text-white hover:bg-red-500 disabled:opacity-50"
              >
                Delete category
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
