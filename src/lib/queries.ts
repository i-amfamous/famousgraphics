import { and, asc, count, desc, eq, like, or, sql } from "drizzle-orm";

import { db } from "./db";
import { categories, projects } from "./db/schema";

const published = eq(projects.status, "published");

export type ProjectWithRelations = Awaited<ReturnType<typeof getProjectBySlug>>;

export async function getFeaturedProjects(limit = 8) {
  return db.query.projects.findMany({
    where: and(published, eq(projects.featured, true)),
    with: {
      category: true,
      images: { orderBy: (image, { asc: order }) => order(image.displayOrder) },
    },
    orderBy: [desc(projects.createdAt)],
    limit,
  });
}

export async function getLatestProjects(limit = 8) {
  return db.query.projects.findMany({
    where: published,
    with: {
      category: true,
      images: { orderBy: (image, { asc: order }) => order(image.displayOrder) },
    },
    orderBy: [desc(projects.createdAt)],
    limit,
  });
}

export async function getPopularProjects(limit = 4) {
  return db.query.projects.findMany({
    where: published,
    with: {
      category: true,
      images: { orderBy: (image, { asc: order }) => order(image.displayOrder) },
    },
    orderBy: [desc(projects.views), desc(projects.createdAt)],
    limit,
  });
}

export async function getProjectBySlug(slug: string) {
  return (
    (await db.query.projects.findFirst({
      where: and(eq(projects.slug, slug), published),
      with: {
        category: true,
        images: { orderBy: (image, { asc: order }) => order(image.displayOrder) },
      },
    })) ?? null
  );
}

export async function getProjectById(id: number) {
  return (
    (await db.query.projects.findFirst({
      where: eq(projects.id, id),
      with: {
        category: true,
        images: { orderBy: (image, { asc: order }) => order(image.displayOrder) },
      },
    })) ?? null
  );
}

export async function getRelatedProjects(
  projectId: number,
  categoryId: number | null,
  limit = 4,
) {
  const conditions = [published, sql`${projects.id} <> ${projectId}`];
  if (categoryId) conditions.push(eq(projects.categoryId, categoryId));
  return db.query.projects.findMany({
    where: and(...conditions),
    with: {
      category: true,
      images: { orderBy: (image, { asc: order }) => order(image.displayOrder) },
    },
    orderBy: [desc(projects.createdAt)],
    limit,
  });
}

export async function getCategoryBySlug(slug: string) {
  return (
    (await db.query.categories.findFirst({
      where: eq(categories.slug, slug),
    })) ?? null
  );
}

export async function getCategoriesWithCounts() {
  return db
    .select({
      id: categories.id,
      name: categories.name,
      slug: categories.slug,
      description: categories.description,
      projectCount: count(projects.id),
    })
    .from(categories)
    .leftJoin(
      projects,
      and(
        eq(projects.categoryId, categories.id),
        eq(projects.status, "published"),
      ),
    )
    .groupBy(categories.id)
    .orderBy(asc(categories.name));
}

export type ProjectFilters = {
  q?: string;
  category?: string;
  tag?: string;
  sort?: "newest" | "oldest";
  offset?: number;
  limit?: number;
};

export async function listProjects(filters: ProjectFilters = {}) {
  const conditions = [published];
  if (filters.q?.trim()) {
    const term = `%${filters.q.trim().replace(/[%"_]/g, "")}%`;
    conditions.push(
      or(like(projects.title, term), like(projects.description, term))!,
    );
  }
  if (filters.category) {
    conditions.push(eq(categories.slug, filters.category));
  }
  if (filters.tag) {
    conditions.push(like(projects.tags, `%${filters.tag}%`));
  }

  const where = and(...conditions);
  const limit = Math.min(Math.max(filters.limit ?? 12, 1), 48);
  const offset = Math.max(filters.offset ?? 0, 0);

  const [items, totals] = await Promise.all([
    db.query.projects.findMany({
      where,
      with: {
        category: true,
        images: { orderBy: (image, { asc: order }) => order(image.displayOrder) },
      },
      orderBy:
        filters.sort === "oldest"
          ? [asc(projects.createdAt)]
          : [desc(projects.createdAt)],
      limit,
      offset,
    }),
    db
      .select({ total: count() })
      .from(projects)
      .leftJoin(categories, eq(projects.categoryId, categories.id))
      .where(where),
  ]);

  return { items, total: totals[0]?.total ?? 0, limit, offset };
}

export async function getAllTags() {
  const rows = await db
    .select({ tags: projects.tags })
    .from(projects)
    .where(published);
  const tags = new Set<string>();
  for (const row of rows) {
    try {
      const parsed: unknown = JSON.parse(row.tags);
      if (Array.isArray(parsed)) {
        for (const tag of parsed) {
          if (typeof tag === "string") tags.add(tag);
        }
      }
    } catch {
      // Ignore malformed legacy rows.
    }
  }
  return Array.from(tags).sort();
}

export async function getDashboardStats() {
  const [stats] = await db
    .select({
      total: count(),
      published: sql<number>`sum(case when ${projects.status} = 'published' then 1 else 0 end)`,
      drafts: sql<number>`sum(case when ${projects.status} = 'draft' then 1 else 0 end)`,
      featured: sql<number>`sum(case when ${projects.featured} = 1 then 1 else 0 end)`,
      views: sql<number>`coalesce(sum(${projects.views}), 0)`,
    })
    .from(projects);
  const [categoryCount] = await db.select({ total: count() }).from(categories);
  return {
    total: Number(stats?.total ?? 0),
    published: Number(stats?.published ?? 0),
    drafts: Number(stats?.drafts ?? 0),
    featured: Number(stats?.featured ?? 0),
    views: Number(stats?.views ?? 0),
    categories: Number(categoryCount?.total ?? 0),
  };
}

export async function getRecentProjects(limit = 6) {
  return db.query.projects.findMany({
    with: { category: true, images: true },
    orderBy: [desc(projects.updatedAt)],
    limit,
  });
}

export async function getAdminProjects() {
  return db.query.projects.findMany({
    with: { category: true, images: true },
    orderBy: [desc(projects.updatedAt)],
  });
}
