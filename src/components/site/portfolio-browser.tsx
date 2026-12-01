"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { LoaderCircle, Search, SlidersHorizontal, X } from "lucide-react";

import { STUDIO_EASE } from "./motion-primitives";
import { ProjectCard } from "./project-card";
import type { CategoryCardData, ProjectCardData } from "@/lib/types";

type ResponseShape = {
  items: ProjectCardData[];
  total: number;
  tags: string[];
  hasMore: boolean;
};

const PAGE_SIZE = 12;

export function PortfolioBrowser({
  categories,
  initialCategory = "",
  initialTag = "",
  initialQuery = "",
  initialSort = "newest",
}: {
  categories: CategoryCardData[];
  initialCategory?: string;
  initialTag?: string;
  initialQuery?: string;
  initialSort?: "newest" | "oldest";
}) {
  const [search, setSearch] = useState(initialQuery);
  const [debounced, setDebounced] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [tag, setTag] = useState(initialTag);
  const [sort, setSort] = useState<"newest" | "oldest">(initialSort);
  const [items, setItems] = useState<ProjectCardData[]>([]);
  const [tags, setTags] = useState<string[]>([]);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");
  const requestId = useRef(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(search.trim()), 300);
    return () => window.clearTimeout(timer);
  }, [search]);

  const buildUrl = useCallback(
    (offset: number) => {
      const params = new URLSearchParams({ limit: String(PAGE_SIZE), offset: String(offset), sort });
      if (debounced) params.set("q", debounced);
      if (category) params.set("category", category);
      if (tag) params.set("tag", tag);
      return `/api/projects?${params.toString()}`;
    },
    [category, debounced, sort, tag],
  );

  const load = useCallback(
    async (offset: number, append: boolean) => {
      const id = ++requestId.current;
      if (append) setLoadingMore(true);
      else setLoading(true);
      setError("");
      try {
        const response = await fetch(buildUrl(offset), { cache: "no-store" });
        if (!response.ok) throw new Error("Request failed");
        const data = (await response.json()) as ResponseShape;
        if (id !== requestId.current) return;
        setItems((current) => (append ? [...current, ...data.items] : data.items));
        setTags(data.tags);
        setTotal(data.total);
        setHasMore(data.hasMore);
      } catch {
        if (id === requestId.current) setError("We could not load the designs. Please try again.");
      } finally {
        if (id === requestId.current) {
          setLoading(false);
          setLoadingMore(false);
        }
      }
    },
    [buildUrl],
  );

  useEffect(() => {
    load(0, false);
  }, [load]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (tag) params.set("tag", tag);
    if (debounced) params.set("q", debounced);
    if (sort !== "newest") params.set("sort", sort);
    window.history.replaceState(
      null,
      "",
      params.size ? `?${params.toString()}` : window.location.pathname,
    );
  }, [category, tag, debounced, sort]);

  const reset = () => {
    setSearch("");
    setCategory("");
    setTag("");
    setSort("newest");
  };
  const hasFilters = Boolean(search || category || tag || sort !== "newest");

  return (
    <div>
      <div className="card-surface mb-10 p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <label className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" />
            <span className="sr-only">Search projects</span>
            <input
              className="field pl-10"
              placeholder="Search designs by title..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <SlidersHorizontal className="pointer-events-none absolute top-1/2 left-3.5 size-3.5 -translate-y-1/2 text-muted" />
              <select
                aria-label="Filter by category"
                className="field appearance-none pl-9 pr-8"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                <option value="">All categories</option>
                {categories.map((item) => (
                  <option key={item.id} value={item.slug}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
            <select
              aria-label="Sort projects"
              className="field w-auto"
              value={sort}
              onChange={(event) => setSort(event.target.value as "newest" | "oldest")}
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
            {hasFilters && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:bg-sand"
              >
                <X className="size-3.5" />
                Clear
              </button>
            )}
          </div>
        </div>

        {tags.length > 0 && (
          <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto border-t border-line pt-5">
            <button
              type="button"
              onClick={() => setTag("")}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 font-display text-xs font-semibold transition-all duration-200 ${
                !tag
                  ? "border-ink bg-ink text-card"
                  : "border-line bg-surface text-muted hover:border-ink/40 hover:text-ink"
              }`}
            >
              All tags
            </button>
            {tags.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTag(tag === item ? "" : item)}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 font-display text-xs font-semibold transition-all duration-200 ${
                  tag === item
                    ? "border-accent bg-accent text-white"
                    : "border-line bg-surface text-muted hover:border-ink/40 hover:text-ink"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mb-6 flex items-center justify-between text-xs font-medium text-muted">
        <p>
          {loading ? "Loading designs..." : `${total} ${total === 1 ? "design" : "designs"} found`}
        </p>
        <p className="hidden sm:block">Curated by FAMOUS GRAPHICS</p>
      </div>

      {error && (
        <div className="card-surface p-8 text-center text-sm text-muted">{error}</div>
      )}

      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="card-surface animate-pulse overflow-hidden">
              <div className="aspect-[4/3] bg-sand" />
              <div className="space-y-3 p-5">
                <div className="h-3 w-20 rounded bg-sand" />
                <div className="h-5 w-3/4 rounded bg-sand" />
              </div>
            </div>
          ))}
        </div>
      ) : items.length > 0 ? (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index % PAGE_SIZE, 8) * 0.045,
                  ease: STUDIO_EASE,
                }}
              >
                <ProjectCard project={project} index={index} />
              </motion.div>
            ))}
          </div>
          {hasMore && (
            <div className="mt-12 text-center">
              <button
                type="button"
                disabled={loadingMore}
                onClick={() => load(items.length, true)}
                className="btn-outline min-w-44 disabled:opacity-50"
              >
                {loadingMore ? <LoaderCircle className="size-4 animate-spin" /> : null}
                {loadingMore ? "Loading..." : "Load more designs"}
              </button>
            </div>
          )}
        </>
      ) : (
        !error && (
          <div className="card-surface flex flex-col items-center px-6 py-20 text-center">
            <div className="mb-5 flex size-14 items-center justify-center rounded-full border border-line bg-sand">
              <Search className="size-6 text-accent-deep" />
            </div>
            <h3 className="heading-font text-xl font-bold text-ink">No designs found</h3>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              Try a different search term, category or tag, or clear the filters to see everything.
            </p>
            {hasFilters && (
              <button type="button" onClick={reset} className="btn-primary mt-7">
                Clear all filters
              </button>
            )}
          </div>
        )
      )}
    </div>
  );
}
